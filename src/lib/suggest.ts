import { CATALOG, type CatalogItem } from '../data/catalog'
import { interestLabel } from './labels'
import type { Budget, Occasion, Profile, Suggestion } from './types'

/**
 * Score catalog items for a profile and return the top 5.
 * Items already given (by name) are skipped. A little randomness among
 * near-equal scores lets "Gợi ý khác" show new ideas.
 */
export function suggestFromCatalog(
  p: Profile,
  occasion: Occasion,
  budget: Budget,
  alreadyGiven: string[] = [],
  exclude: string[] = [],
  trendingOnly = false,
): Suggestion[] {
  const given = new Set(alreadyGiven.map((s) => s.toLowerCase()))
  const skip = new Set(exclude.map((s) => s.toLowerCase()))
  const age = p.age ?? 30

  const scored: { item: CatalogItem; score: number; matched: string[] }[] = []
  for (const item of CATALOG) {
    if (given.has(item.name.toLowerCase()) || given.has(item.vi.toLowerCase())) continue
    if (skip.has(item.name.toLowerCase())) continue
    if (trendingOnly && !item.trending) continue
    // Age must fit (with a little slack)
    if (age < item.ages[0] - 1 || age > item.ages[1] + 3) continue
    // Gender
    if (item.g === 'f' && p.gender === 'male') continue
    if (item.g === 'm' && p.gender === 'female') continue
    // Budget: allow 15% over the max
    if (budget.max > 0 && item.price > budget.max * 1.15) continue

    let score = 0
    const matched = item.tags.filter((t) => p.interests.includes(t))
    score += matched.length * 10
    if (item.rel?.includes(p.relationship)) score += 4
    if (item.occasions?.includes(occasion)) score += 4
    if (item.trending) score += 3
    // Prefer items using a good part of the budget
    if (budget.max > 0) {
      if (item.price >= budget.min && item.price <= budget.max) score += 5
      else if (item.price < budget.min) score -= Math.min(5, (budget.min - item.price) / 10)
    }
    // Gift cards only as a fallback
    if (item.tags.length === 0) score -= 6
    // If the person has interests, items matching none of them rank lower
    if (p.interests.length > 0 && matched.length === 0) score -= 4
    score += Math.random() * 3
    scored.push({ item, score, matched })
  }

  scored.sort((a, b) => b.score - a.score)

  // Diversity: avoid two items with the same first tag
  const picked: typeof scored = []
  const usedTag = new Set<string>()
  for (const s of scored) {
    const main = s.item.tags[0] ?? 'card'
    if (usedTag.has(main) && picked.length < 3) continue
    usedTag.add(main)
    picked.push(s)
    if (picked.length === 5) break
  }
  if (picked.length < 5) {
    for (const s of scored) {
      if (!picked.includes(s)) picked.push(s)
      if (picked.length === 5) break
    }
  }

  return picked.map(({ item, matched }) => ({
    name: item.name,
    nameVi: item.vi,
    reason: buildReason(item, matched, p),
    priceEstimate: `~$${item.price}`,
    searchQuery: item.name,
    stores: item.stores,
    source: 'catalog' as const,
  }))
}

function buildReason(item: CatalogItem, matched: string[], p: Profile): string {
  const parts = [item.why + '.']
  if (matched.length) {
    parts.push(`Hợp với sở thích ${matched.map(interestLabel).join(', ').toLowerCase()} của ${p.name || 'người nhận'}.`)
  }
  if (item.trending) parts.push('Đang được ưa chuộng năm nay.')
  return parts.join(' ')
}
