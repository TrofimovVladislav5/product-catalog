import { useState } from 'react'
import { Skeleton } from '../Skeleton'
import { ImageOff } from 'lucide-react'
import styles from './Image.module.css'

type ImageStatus = 'loading' | 'loaded' | 'error'

interface ImageProps {
  src: string
  alt: string
  className?: string
  loading?: 'lazy' | 'eager'
}

export const Image = ({ src, alt, className = '', loading = 'eager' }: ImageProps) => {
  const [status, setStatus] = useState<ImageStatus>('loading')

  return (
    <span className={`${styles.imageWrapper} ${className}`} data-status={status}>
      {status === 'loading' && <Skeleton className={styles.skeleton} />}

      {status === 'error' ? (
        <span className={styles.fallback} role='img' aria-label={`${alt}: изображение недоступно`}>
          <ImageOff className={styles.fallbackIcon} strokeWidth={1.5} aria-hidden='true' />

          <span>Нет изображения</span>
        </span>
      ) : (
        <img
          src={src}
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
