import type { Budget } from './types'

/**
 * US retailers. We link to each store's search page for the gift name,
 * because live product/price data needs paid APIs. The search page always
 * shows current items and prices.
 */
export interface Store {
  key: string
  name: string
  url: (query: string, budget?: Budget) => string
}

const q = encodeURIComponent

export const STORES: Store[] = [
  {
    key: 'amazon',
    name: 'Amazon',
    url: (s, b) => {
      let u = `https://www.amazon.com/s?k=${q(s)}`
      // Amazon price filter is in cents: p_36:min-max
      if (b && b.max > 0) u += `&rh=p_36%3A${Math.round(b.min * 100)}-${Math.round(b.max * 100)}`
      return u
    },
  },
  {
    key: 'walmart',
    name: 'Walmart',
    url: (s, b) => {
      let u = `https://www.walmart.com/search?q=${q(s)}`
      if (b && b.max > 0) u += `&min_price=${b.min}&max_price=${b.max}`
      return u
    },
  },
  { key: 'target', name: 'Target', url: (s) => `https://www.target.com/s?searchTerm=${q(s)}` },
  { key: 'costco', name: 'Costco', url: (s) => `https://www.costco.com/s?keyword=${q(s)}` },
  {
    key: 'ebay',
    name: 'eBay',
    url: (s, b) => {
      let u = `https://www.ebay.com/sch/i.html?_nkw=${q(s)}`
      if (b && b.max > 0) u += `&_udlo=${b.min}&_udhi=${b.max}`
      return u
    },
  },
  {
    key: 'etsy',
    name: 'Etsy',
    url: (s, b) => {
      let u = `https://www.etsy.com/search?q=${q(s)}`
      if (b && b.max > 0) u += `&min=${b.min}&max=${b.max}`
      return u
    },
  },
  { key: 'macys', name: "Macy's", url: (s) => `https://www.macys.com/shop/search?keyword=${q(s)}` },
  { key: 'sephora', name: 'Sephora', url: (s) => `https://www.sephora.com/search?keyword=${q(s)}` },
  { key: 'ulta', name: 'Ulta', url: (s) => `https://www.ulta.com/search?search=${q(s)}` },
  { key: 'bestbuy', name: 'Best Buy', url: (s) => `https://www.bestbuy.com/site/searchpage.jsp?st=${q(s)}` },
  { key: 'nordstrom', name: 'Nordstrom', url: (s) => `https://www.nordstrom.com/sr?keyword=${q(s)}` },
  { key: 'homedepot', name: 'Home Depot', url: (s) => `https://www.homedepot.com/s/${q(s)}` },
  { key: 'dickssportinggoods', name: "Dick's", url: (s) => `https://www.dickssportinggoods.com/search/SearchDisplay?searchTerm=${q(s)}` },
  { key: 'rei', name: 'REI', url: (s) => `https://www.rei.com/search?q=${q(s)}` },
  { key: 'barnesandnoble', name: 'Barnes & Noble', url: (s) => `https://www.barnesandnoble.com/s/${q(s)}` },
  { key: 'williamssonoma', name: 'Williams Sonoma', url: (s) => `https://www.williams-sonoma.com/search/results.html?words=${q(s)}` },
]

export const storeByKey = (k: string) => STORES.find((s) => s.key === k)

/** Always include Amazon + Walmart, then the item-specific stores, max 5 links. */
export function storesFor(keys: string[]): Store[] {
  const wanted = ['amazon', ...keys.map((k) => k.toLowerCase().replace(/[^a-z]/g, '')), 'walmart']
  const out: Store[] = []
  for (const k of wanted) {
    const s = storeByKey(k) ?? STORES.find((x) => x.name.toLowerCase().replace(/[^a-z]/g, '') === k)
    if (s && !out.includes(s)) out.push(s)
    if (out.length >= 5) break
  }
  return out
}
