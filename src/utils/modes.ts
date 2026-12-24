import type { DemoMode } from '../types'

export const DEMO_MODES = [
  { value: 'normal', label: 'Обычный' },
  { value: 'loading', label: 'Загрузка' },
  { value: 'error', label: 'Ошибка' },
] as const

export const readMode = (): DemoMode => {
  const mode = new URLSearchParams(window.location.search).get('mode')

  return DEMO_MODES.find((item) => item.value === mode)?.value ?? 'normal'
}

export const writeMode = (mode: DemoMode) => {
  const url = new URL(window.location.href)

  if (mode === 'normal') {
    url.searchParams.delete('mode')
  } else {
    url.searchParams.set('mode', mode)
  }

  window.history.replaceState(window.history.state, '', url)
}
