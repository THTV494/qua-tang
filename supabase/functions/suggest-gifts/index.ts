// Supabase Edge Function: suggest-gifts
// Asks Claude for up to 5 gift ideas. The Anthropic API key stays here on the server
// (secret ANTHROPIC_API_KEY), never in the browser.
import Anthropic from 'npm:@anthropic-ai/sdk@1.17.0'
import { createClient } from 'npm:@supabase/supabase-js@2.120.0'

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

const STORE_KEYS = [
  'amazon', 'walmart', 'target', 'costco', 'ebay', 'etsy', 'macys', 'sephora', 'ulta',
  'bestbuy', 'nordstrom', 'homedepot', 'dickssportinggoods', 'rei', 'barnesandnoble', 'williamssonoma',
]

const SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['suggestions'],
  properties: {
    suggestions: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['name', 'name_vi', 'reason', 'price_estimate', 'search_query', 'stores'],
        properties: {
          name: { type: 'string', description: 'Gift name in English' },
          name_vi: { type: 'string', description: 'Gift name in Vietnamese' },
          reason: { type: 'string', description: 'Why this gift fits, in Vietnamese, 1-3 sentences' },
          price_estimate: { type: 'string', description: 'Typical US price, e.g. "$40–60"' },
          search_query: { type: 'string', description: 'Short English search query for US store websites' },
          stores: { type: 'array', items: { type: 'string', enum: STORE_KEYS } },
        },
      },
    },
  },
}

const OCCASIONS: Record<string, string> = {
  christmas: 'Christmas',
  thanksgiving: 'Thanksgiving',
  new_year: 'New Year (also Vietnamese Lunar New Year / Tết)',
  birthday: 'Birthday',
  july_4: 'Fourth of July (Independence Day)',
  other: 'a general occasion',
}

const SYSTEM = `You are a thoughtful gift advisor for a Vietnamese family living in the United States.
Suggest gifts that can be bought from major US retailers (Amazon, Walmart, Target, Costco, eBay, Etsy, Macy's, Sephora, Ulta, Best Buy, Nordstrom, Home Depot, Dick's, REI, Barnes & Noble, Williams Sonoma).
Rules:
- Return at most 5 suggestions, each a distinct kind of gift (do not repeat variations of one idea).
- Stay inside the budget. Prefer specific, currently popular products or well-known brands when they fit, mixed with personal or thoughtful ideas.
- Never suggest something already given (listed as past gifts) or anything in the excluded list.
- Write "name_vi" and "reason" in natural Vietnamese. The reason should explain why it suits this specific person (age, interests, relationship, occasion).
- "search_query" must be short English keywords that find the item on US store sites.
- "stores": 2–4 store keys that actually sell this kind of item.`

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors })
  const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } })

  try {
    // Only signed-in users of this Supabase project may use the AI (protects your API credit).
    const authHeader = req.headers.get('Authorization') ?? ''
    const sb = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_ANON_KEY')!, {
      global: { headers: { Authorization: authHeader } },
    })
    const { data: userData } = await sb.auth.getUser(authHeader.replace(/^Bearer\s+/i, ''))
    if (!userData?.user) return json({ error: 'Bạn cần đăng nhập để dùng AI.' }, 401)
    const allowed = Deno.env.get('ALLOWED_EMAIL')
    if (allowed && userData.user.email?.toLowerCase() !== allowed.toLowerCase()) {
      return json({ error: 'Tài khoản này không được phép dùng AI.' }, 403)
    }

    const apiKey = Deno.env.get('ANTHROPIC_API_KEY')
    if (!apiKey) return json({ error: 'Chưa cài ANTHROPIC_API_KEY cho Supabase.' }, 500)

    const body = await req.json()
    const { profile, description, occasion, budget, pastGifts = [], exclude = [] } = body ?? {}

    const lines: string[] = []
    lines.push(`Occasion: ${OCCASIONS[occasion] ?? occasion}`)
    lines.push(`Budget: $${budget?.min ?? 0} – $${budget?.max ?? 100} USD`)
    if (profile) {
      lines.push(`Recipient: ${profile.name || '(no name)'}`)
      lines.push(`Relationship to me: ${profile.relationship}`)
      if (profile.age) lines.push(`Age: ${profile.age}`)
      lines.push(`Gender: ${profile.gender}`)
      if (profile.interests?.length) lines.push(`Interests: ${profile.interests.join(', ')}`)
      if (profile.notes) lines.push(`Notes about them: ${profile.notes}`)
    }
    if (description) lines.push(`Free description of the person (may be Vietnamese):\n${description}`)
    if (pastGifts.length) lines.push(`Past gifts already given to them (do not repeat): ${pastGifts.join('; ')}`)
    if (exclude.length) lines.push(`Already suggested, give different ideas: ${exclude.join('; ')}`)
    lines.push(`Today is ${new Date().toISOString().slice(0, 10)}.`)

    const client = new Anthropic({ apiKey })
    const response = await client.beta.messages.create({
      model: 'claude-opus-5-5',
      max_tokens: 8000,
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      output_config: { effort: 'low', format: { type: 'json_schema', schema: SCHEMA } },
      system: SYSTEM,
      messages: [{ role: 'user', content: lines.join('\n') }],
    })

    if (response.stop_reason === 'refusal') {
      return json({ error: 'AI từ chối yêu cầu này. Hãy thử mô tả khác.' }, 422)
    }
    const text = response.content
      .filter((b) => b.type === 'text')
      .map((b) => (b as { text: string }).text)
      .join('')
    const parsed = JSON.parse(text)
    return json({ suggestions: (parsed.suggestions ?? []).slice(0, 5) })
  } catch (e) {
    console.error(e)
    let msg = e instanceof Error ? e.message : String(e)
    if (e instanceof Anthropic.AuthenticationError) msg = 'Claude API key không hợp lệ.'
    else if (e instanceof Anthropic.RateLimitError) msg = 'Gọi AI quá nhiều, đợi một chút rồi thử lại.'
    else if (e instanceof Anthropic.APIError && e.status === 400 && /credit/i.test(e.message))
      msg = 'Tài khoản Claude API hết credit. Nạp thêm tại platform.claude.com.'
    return json({ error: msg }, 500)
  }
})
