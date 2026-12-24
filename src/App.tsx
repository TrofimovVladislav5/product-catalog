import { useRef, useState } from 'react'
import Logo from './assets/polka-icon.svg?react'
import { Catalog, DemoControls, SearchInput } from './components'
import { useProducts } from './hooks/useProducts'
import styles from './App.module.css'

export default function App() {
  const searchInputRef = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')
  const { state, reload } = useProducts()

  return (
    <>
      <header className={styles.header}>
        <div className={`page-container ${styles.headerContainer}`}>
          <div className={styles.logo}>
            <Logo aria-hidden='true' />
            Полка
          </div>
          <SearchInput inputRef={searchInputRef} onSearch={setQuery} />
        </div>
      </header>

      <main className={`page-container ${styles.main}`}>
        <Catalog
          state={state}
          query={query}
          searchInputRef={searchInputRef}
          onRetry={() => reload()}
        />
      </main>

      <footer className={styles.footer}>
        <div className='page-container'>
          <DemoControls mode={state.mode} onModeChange={reload} />
        </div>
      </footer>
    </>
  )
}
