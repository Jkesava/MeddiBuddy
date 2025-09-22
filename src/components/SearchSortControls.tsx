import React, { useState, useMemo } from 'react'
import { debounce } from '../utils/debounce'

type Props = {
  search: string
  onSearch: (s: string) => void
  order: string
  onOrderChange: (o: string) => void
  onPrev: () => void
  onNext: () => void
  page: number
}

export default function SearchSortControls({ search, onSearch, order, onOrderChange, onPrev, onNext, page }: Props) {
  const [local, setLocal] = useState(search)

  // debounced callback so parent receives changes after user stops typing
  const debounced = useMemo(() => debounce((s: string) => onSearch(s), 400), [onSearch])

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setLocal(e.target.value)
    debounced(e.target.value)
  }

  return (
    <div className="controls">
      <input className="search" placeholder="Search name or symbol..." value={local} onChange={handleChange} />
      <select className="select" value={order} onChange={(e) => onOrderChange(e.target.value)}>
        <option value="market_cap_desc">Market Cap Desc</option>
        <option value="market_cap_asc">Market Cap Asc</option>
        <option value="volume_desc">Volume Desc</option>
        <option value="volume_asc">Volume Asc</option>
        <option value="price_desc">Price Desc</option>
        <option value="price_asc">Price Asc</option>
      </select>
      <div style={{ marginLeft: 'auto' }} className="small">
        <button onClick={onPrev} aria-label="previous page">Prev</button>
        <span style={{ margin: '0 8px' }}>Page {page}</span>
        <button onClick={onNext} aria-label="next page">Next</button>
      </div>
    </div>
  )
}

