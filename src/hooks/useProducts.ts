import { useEffect, useState } from 'react'
import { readMode, writeMode } from '../utils/modes'
import { fetchProducts } from '../utils/products'
import type { DemoMode, Product } from '../types'

const DEMO_DELAY = 3000

export type CatalogState =
  | { status: 'loading' | 'error'; mode: DemoMode }
  | { status: 'success'; mode: DemoMode; products: Product[] }

export const useProducts = () => {
  const [state, setState] = useState<CatalogState>(() => ({
    mode: readMode(),
    status: 'loading',
  }))

  useEffect(() => {
    if (state.status !== 'loading') return

    const { mode } = state
    const controller = new AbortController()
    const { signal } = controller

    const load = async () => {
      try {
        if (mode === 'error') {
          throw new Error('Демонстрационная ошибка загрузки')
        }

        const products = await fetchProducts(signal)

        if (signal.aborted) return

        if (mode === 'loading') {
          writeMode('normal')
        }

        setState({
          mode: 'normal',
          status: 'success',
          products,
        })
      } catch (error) {
        if (signal.aborted) return

        console.error(error)

        setState({
          mode,
          status: 'error',
        })
      }
    }

    const delay = mode === 'loading' ? DEMO_DELAY : 0
    const timer = window.setTimeout(load, delay)

    return () => {
      window.clearTimeout(timer)
      controller.abort()
    }
  }, [state])

  const reload = (mode: DemoMode = 'normal') => {
    writeMode(mode)

    setState({
      mode,
      status: 'loading',
    })
  }

  return { state, reload }
}
