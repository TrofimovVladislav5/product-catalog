import { useState } from 'react'
import { Skeleton } from './Skeleton'
import { ImageOff } from 'lucide-react'
import styles from './Image.module.css'

type ImageStatus = 'loading' | 'loaded' | 'error'

interface ImageProps {
  src?: string | null
  alt: string
  className?: string
  loading?: 'lazy' | 'eager'
}

export const Image = ({ src, alt, className = '', loading = 'eager' }: ImageProps) => {
  const [status, setStatus] = useState<ImageStatus>(src?.trim() ? 'loading' : 'error')

  return (
    <span className={`${styles.imageWrapper} ${className}`} data-status={status}>
      {status === 'loading' && <Skeleton className={styles.skeleton} />}

      {status === 'error' ? (
        <span
          className={styles.fallback}
          role='img'
          aria-label={alt ? `${alt}: изображение недоступно` : 'Нет изображения'}
        >
          <ImageOff className={styles.fallbackIcon} strokeWidth={1.5} aria-hidden='true' />

          <span>Нет изображения</span>
        </span>
      ) : (
        <img
          src={src ?? undefined}
          alt={alt}
          loading={loading}
          className={styles.image}
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
        />
      )}
    </span>
  )
}
