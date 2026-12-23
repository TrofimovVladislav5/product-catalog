import { useRef, useEffect } from 'react';
import { Search } from 'lucide-react'
import { Button } from '../Button'
import styles from './SearchInput.module.css'

interface SearchInputProps {
    placeholder?: string;
    className?: string;
    delay?: number;
    onSearch: (value: string) => void;
}

export const SearchInput = ({
    placeholder = "Название товара",
    className = "",
    delay = 300,
    onSearch
}: SearchInputProps) => {
    const inputRef = useRef<HTMLInputElement>(null)
    const timeoutRef = useRef<number | undefined>(undefined)
    const handleInputChange = () => {
        window.clearTimeout(timeoutRef.current)

        timeoutRef.current = window.setTimeout(() => {
            onSearch(inputRef.current?.value.trim() ?? "")
        }, delay)
    }

    const handleSearch = () => {
        window.clearTimeout(timeoutRef.current)
        onSearch(inputRef.current?.value.trim() ?? "")
    }

    useEffect(() => {
        return () => window.clearTimeout(timeoutRef.current)
    }, [onSearch, delay])

    return (
        <form 
            role="search"
            className={`${styles.inputForm} ${className}`}
            onSubmit={(event) => {
                event.preventDefault()
                handleSearch()
            }}
        >
            <input
                ref={inputRef}
                onChange={handleInputChange}
                placeholder={placeholder}
                aria-label="Поиск по названию товара"
                className={styles.input}
            />
            <Button
                type="submit" 
                className={styles.searchButton}
                aria-label="Найти товары"
            >
                <Search
                    className={styles.searchIcon}
                    aria-hidden="true"
                />
            </Button>
        </form>
    )
}