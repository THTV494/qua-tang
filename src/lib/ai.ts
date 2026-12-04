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
