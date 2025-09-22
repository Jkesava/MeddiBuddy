import React from 'react'
import { Coin } from '../types/coin'

type Props = {
  coins: Coin[]
  loading: boolean
  onRowClick: (c: Coin) => void
}

export default function CoinsTable({ coins, loading, onRowClick }: Props) {
  if (loading) return <div className="table loading">Loading coins...</div>
  if (coins.length === 0) return <div className="table loading">No coins found.</div>

  return (
    <div className="table">
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Price (USD)</th>
            <th>24h Change</th>
            <th>Market Cap</th>
            <th>24h Volume</th>
          </tr>
        </thead>
        <tbody>
          {coins.map((c) => (
            <tr key={c.id} className="row-clickable" onClick={() => onRowClick(c)}>
              <td>{c.market_cap_rank ?? '—'}</td>
              <td>
                <div className="coin-name">
                  {c.image && <img src={c.image} alt={`${c.name} logo`} className="coin-image" />}
                  <div>
                    <div style={{ fontWeight: 600 }}>{c.name}</div>
                    <div className="small">{c.symbol.toUpperCase()}</div>
                  </div>
                </div>
              </td>
              <td>${c.current_price.toLocaleString()}</td>
              <td>
                <div className="small">
                  {c.price_change_24h?.toFixed(2)} ({c.price_change_percentage_24h?.toFixed(2)}%)
                </div>
              </td>
              <td>${c.market_cap?.toLocaleString()}</td>
              <td>${c.total_volume?.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

