import { useEffect, useState, useCallback } from 'react'
import { fetchMarkets } from '../api/coingecko'
import { Coin } from '../types/coin'

export function useCoins() {
  const [coins, setCoins] = useState<Coin[]>([])
  const [page, setPage] = useState(1)
  const [perPage] = useState(50)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [order, setOrder] = useState<'market_cap_desc' | 'market_cap_asc' | 'volume_desc' | 'volume_asc' | string>('market_cap_desc')

  const load = useCallback(async (opts?: { page?: number; search?: string; order?: string }) => {
    setLoading(true)
    setError(null)
    try {
      const p = opts?.page ?? page
      const s = opts?.search ?? search
      const o = opts?.order ?? order
      const data = await fetchMarkets({
        page: p,
        per_page: perPage,
        order: o,
        search: s,
      })
      setCoins(data)
    } catch (err: any) {
      console.error(err)
      setError(err?.message || 'Failed to fetch coins')
    } finally {
      setLoading(false)
    }
  }, [page, perPage, search, order])

  useEffect(() => {
    load({ page, search, order })
  }, [page, search, order, load])

  return {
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
    reload: () => load({ page, search, order }),
  }
}

