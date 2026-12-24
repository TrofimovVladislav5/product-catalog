import { useEffect } from 'react'
import type { ReactNode } from 'react'
import { CircleCheck } from 'lucide-react'
import { CloseButton } from './Button'
import styles from './Toast.module.css'

interface ToastProps {
  title: string
  children?: ReactNode
  duration?: number
  onClose: () => void
}

export const Toast = ({ title, children, duration = 4000, onClose }: ToastProps) => {
  useEffect(() => {
    const timeout = window.setTimeout(onClose, duration)

    return () => window.clearTimeout(timeout)
  }, [duration, onClose])

  return (
    <div className={`card-surface ${styles.toast}`}>
      <CircleCheck className={styles.icon} aria-hidden='true' />

      <div className={styles.content} role='status'>
        <span className={styles.title}>{title}</span>
        {children}
      </div>

      <CloseButton label='Закрыть уведомление' onClick={onClose} />

      <span
        className={styles.progress}
        style={{ animationDuration: `${duration}ms` }}
        aria-hidden='true'
      />
    </div>
  )
}
