import React, { useState } from 'react'
import { useCoins } from './hooks/useCoins'
import SearchSortControls from './components/SearchSortControls'
import CoinsTable from './components/CoinsTable'
import Highlights from './components/Highlights'
import CoinModal from './components/CoinModal'
import { Coin } from './types/coin'

export default function App() {
  const {
    coins,
    loading,
    error,
    page,
    setPage,
    perPage,
    search,
    setSearch,
    order,
    setOrder,
    reload,
  } = useCoins()

  const [selected, setSelected] = useState<Coin | null>(null)

  const onPrev = () => setPage(Math.max(1, page - 1))
  const onNext = () => setPage(page + 1)

  return (
    <div className="app">
      <div className="header">
        <div>
          <h1>Crypto Dashboard</h1>
          <div className="small">Live market data from CoinGecko</div>
        </div>
        <div>
          <button onClick={() => reload()}>Refresh</button>
        </div>
      </div>

      <Highlights />

      <div style={{ marginBottom: 12 }}>
        <SearchSortControls
          search={search}
          onSearch={setSearch}
          order={order}
          onOrderChange={setOrder}
          onPrev={onPrev}
          onNext={onNext}
          page={page}
        />
      </div>

      {error && <div className="error">{error}</div>}

      <CoinsTable coins={coins} loading={loading} onRowClick={(c) => setSelected(c)} />

      <div className="pager small">
        <div>Showing {coins.length} rows • Page {page} • {perPage} per page</div>
      </div>

      <CoinModal id={selected?.id ?? null} onClose={() => setSelected(null)} />
    </div>
  )
}

