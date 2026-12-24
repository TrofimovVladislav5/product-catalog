import { useEffect, useRef } from 'react'
import type { RefObject, FormEvent } from 'react'
import { Search } from 'lucide-react'
import styles from './SearchInput.module.css'

interface SearchInputProps {
  inputRef: RefObject<HTMLInputElement | null>
  onSearch: (value: string) => void
  delay?: number
}

export const SearchInput = ({ inputRef, onSearch, delay = 300 }: SearchInputProps) => {
  const timer = useRef<number | undefined>(undefined)

  const search = () => {
    window.clearTimeout(timer.current)
    onSearch(inputRef.current?.value.trim() ?? '')
  }

  const handleChange = () => {
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(search, delay)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    search()
  }

  useEffect(() => {
    return () => window.clearTimeout(timer.current)
  }, [delay, onSearch])

  return (
    <form role='search' className={styles.inputForm} onSubmit={handleSubmit}>
      <input
        ref={inputRef}
        type='search'
        className={styles.input}
        onChange={handleChange}
        placeholder='Поиск по названию'
        aria-label='Поиск по названию товара'
      />

      <button type='submit' className={styles.searchButton} aria-label='Найти товары'>
        <Search className={styles.searchIcon} aria-hidden='true' />
      </button>
    </form>
  )
}
