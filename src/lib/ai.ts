import { supabase } from './supabase'
import type { Budget, Occasion, Profile, Suggestion } from './types'

export interface AiRequest {
  profile?: Profile
  description?: string
  occasion: Occasion
  budget: Budget
  pastGifts: string[]
  exclude?: string[]
}

/** Calls the `suggest-gifts` Supabase Edge Function, which calls Claude with the secret API key. */
export async function suggestWithAI(req: AiRequest): Promise<Suggestion[]> {
  if (!supabase) {
    throw new Error('Chế độ AI cần kết nối Supabase và Claude API key. Xem hướng dẫn cài đặt trong README.')
  }
  const { data, error } = await supabase.functions.invoke('suggest-gifts', { body: req })
  if (error) {
    let msg = error.message
    try {
      const body = await (error as { context?: Response }).context?.json()
      if (body?.error) msg = body.error
    } catch {
      /* ignore */
    }
    throw new Error(msg)
  }
  const items = (data?.suggestions ?? []) as {
    name: string
    name_vi: string
    reason: string
    price_estimate: string
    search_query: string
    stores: string[]
  }[]
  return items.slice(0, 5).map((s) => ({
    name: s.name,
    nameVi: s.name_vi,
    reason: s.reason,
    priceEstimate: s.price_estimate,
    searchQuery: s.search_query || s.name,
    stores: s.stores ?? [],
    source: 'ai' as const,
  }))
}

/** Paid API mode is used only when the site is built with VITE_ENABLE_API_AI=true. */
export const apiAiEnabled = import.meta.env.VITE_ENABLE_API_AI === 'true'

const OCC: Record<string, string> = {
  christmas: 'Christmas',
  thanksgiving: 'Thanksgiving',
  new_year: 'Năm mới / Tết',
  birthday: 'Sinh nhật',
  july_4: 'Lễ 4/7 (Independence Day)',
  other: 'dịp bất kỳ',
}
const REL: Record<string, string> = {
  spouse: 'vợ/chồng',
  parent: 'bố/mẹ',
  child: 'con',
  sibling: 'anh/chị/em',
  family: 'họ hàng',
  friend: 'bạn',
  coworker: 'đồng nghiệp',
}
const GEN: Record<string, string> = { female: 'nữ', male: 'nam', other: 'không rõ' }

/**
 * Free AI mode: builds a prompt and opens it in claude.ai (uses the person's own
 * Claude account, free plan works), so no paid API key is needed.
 */
export function claudeAiUrl(req: AiRequest, interestLabels: (k: string) => string): string {
  const L: string[] = []
  L.push('Tôi là người Việt sống ở Mỹ, cần gợi ý quà tặng.')
  L.push(`Dịp: ${OCC[req.occasion] ?? req.occasion}. Ngân sách: $${req.budget.min}–$${req.budget.max}.`)
  const p = req.profile
  if (p) {
    const bits = [
      p.name && `Tên: ${p.name}`,
      `quan hệ: ${REL[p.relationship] ?? p.relationship}`,
      p.age ? `${p.age} tuổi` : '',
      `giới tính: ${GEN[p.gender] ?? p.gender}`,
      p.interests.length ? `sở thích: ${p.interests.map(interestLabels).join(', ')}` : '',
      p.notes && `ghi chú: ${p.notes}`,
    ].filter(Boolean)
    L.push(`Người nhận: ${bits.join('; ')}.`)
  }
  if (req.description) L.push(`Mô tả thêm: ${req.description}`)
  if (req.pastGifts.length) L.push(`Đã từng tặng (đừng gợi ý lại): ${req.pastGifts.join('; ')}.`)
  L.push(
    "Hãy gợi ý tối đa 5 món quà mua được ở Mỹ (Amazon, Walmart, Target, Costco, eBay, Etsy, Macy's, Sephora…), ưu tiên món đang được ưa chuộng năm nay. " +
      'Với mỗi món: tên, giá tham khảo, lý do vì sao hợp với người này, và link tìm kiếm Amazon dạng https://www.amazon.com/s?k=... cùng link Walmart dạng https://www.walmart.com/search?q=... . Trả lời bằng tiếng Việt, ngắn gọn.',
  )
  return `https://claude.ai/new?q=${encodeURIComponent(L.join('\n'))}`
}
