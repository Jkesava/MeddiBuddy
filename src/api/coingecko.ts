import { Coin } from '../types/coin'

const BASE = import.meta.env.VITE_CG_API || 'https://api.coingecko.com/api/v3'

function buildQuery(params: Record<string, any>) {
  const q = new URLSearchParams()
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null) q.set(k, String(v))
  })
  return q.toString()
}

/**
 * Markets endpoint wrapper
 */
export async function fetchMarkets({
  page = 1,
  per_page = 50,
  vs_currency = 'usd',
  order = 'market_cap_desc',
  search = '',
  price_change_percentage = '24h',
}: {
  page?: number
  per_page?: number
  vs_currency?: string
  order?: string
  search?: string
  price_change_percentage?: string
}): Promise<Coin[]> {
  // Using markets endpoint
  const params = {
    vs_currency,
    order,
    per_page,
    page,
    price_change_percentage,
    sparkline: false,
  }
  const url = `${BASE}/coins/markets?${buildQuery(params)}`
  const res = await fetch(url)
  if (!res.ok) {
    throw new Error(`CoinGecko markets fetch failed: ${res.status}`)
  }
  const data = await res.json()
  // If `search` provided, filter client-side (small dataset)
  if (search && typeof search === 'string') {
    const s = search.toLowerCase()
    return (data as Coin[]).filter(
      (c) => c.name.toLowerCase().includes(s) || c.symbol.toLowerCase().includes(s)
    )
  }
  return data as Coin[]
}

/**
 * Trending wrapper
 */
export async function fetchTrending() {
  const url = `${BASE}/search/trending`
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Trending fetch failed: ${res.status}`)
  const data = await res.json()
  // returns coins array under `coins` key. Keep only small info
  return data.coins || []
}

/**
 * Single coin details
 */
export async function fetchCoinDetail(id: string) {
  const url = `${BASE}/coins/${encodeURIComponent(id)}?localization=false&tickers=false&market_data=true&community_data=false&developer_data=false&sparkline=false`
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Coin detail fetch failed: ${res.status}`)
  return res.json()
}

