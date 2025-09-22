import React, { useEffect, useState } from 'react'
import { fetchMarkets, fetchTrending } from '../api/coingecko'
import { Coin } from '../types/coin'

export default function Highlights() {
  const [gainers, setGainers] = useState<Coin[]>([])
  const [losers, setLosers] = useState<Coin[]>([])
  const [trending, setTrending] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function load() {
      setLoading(true)
      setError(null)
      try {
        // fetch first page (top coins)
        const top = await fetchMarkets({ per_page: 100, page: 1 })
        // compute gainers and losers from page
        const sortedByChange = [...top].sort((a, b) => (b.price_change_percentage_24h ?? 0) - (a.price_change_percentage_24h ?? 0))
        setGainers(sortedByChange.slice(0, 5))
        setLosers(sortedByChange.slice(-5).reverse())
        const t = await fetchTrending()
        setTrending(t)
      } catch (err: any) {
        console.error(err)
        setError('Failed to load highlights')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  if (loading) return <div className="highlights"><div className="highlight-card">Loading highlights...</div></div>
  if (error) return <div className="highlights"><div className="highlight-card error">{error}</div></div>

  return (
    <div className="highlights" aria-live="polite">
      <div className="highlight-card">
        <h4>Top 5 Gainers (24h)</h4>
        <ul>
          {gainers.map((c) => (
            <li key={c.id} className="small">
              {c.name} — {c.price_change_percentage_24h?.toFixed(2)}%
            </li>
          ))}
        </ul>
      </div>

      <div className="highlight-card">
        <h4>Top 5 Losers (24h)</h4>
        <ul>
          {losers.map((c) => (
            <li key={c.id} className="small">
              {c.name} — {c.price_change_percentage_24h?.toFixed(2)}%
            </li>
          ))}
        </ul>
      </div>

      <div className="highlight-card">
        <h4>Trending</h4>
        <ul>
          {trending.map((t: any, idx: number) => (
            <li key={idx} className="small">
              {t.item?.name} ({t.item?.symbol}) — Market cap rank: {t.item?.market_cap_rank ?? '—'}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

