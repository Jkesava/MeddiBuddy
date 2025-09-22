import React, { useEffect, useState } from 'react'
import { fetchCoinDetail } from '../api/coingecko'

type Props = {
  id: string | null
  onClose: () => void
}

export default function CoinModal({ id, onClose }: Props) {
  const [detail, setDetail] = useState<any | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!id) return
    setLoading(true)
    setError(null)
    fetchCoinDetail(id)
      .then((d) => setDetail(d))
      .catch((e) => {
        console.error(e)
        setError('Failed to load coin details')
      })
      .finally(() => setLoading(false))
  }, [id])

  if (!id) return null

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} style={{ float: 'right' }}>Close</button>
        {loading && <div className="loading">Loading details...</div>}
        {error && <div className="error">{error}</div>}
        {detail && (
          <div>
            <h2>{detail.name} ({detail.symbol?.toUpperCase()})</h2>
            <p className="small">Market Rank: {detail.market_cap_rank}</p>
            <p>Current Price (USD): ${detail.market_data?.current_price?.usd?.toLocaleString()}</p>
            <p>Market Cap: ${detail.market_data?.market_cap?.usd?.toLocaleString()}</p>
            <p>24h Change: {detail.market_data?.price_change_24h_in_currency?.usd?.toFixed(2)} USD</p>
            <div dangerouslySetInnerHTML={{ __html: detail.description?.en?.slice(0, 800) || '' }} />
          </div>
        )}
      </div>
    </div>
  )
}

