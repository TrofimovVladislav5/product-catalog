import { useEffect, useRef } from 'react'
import type { KeyboardEvent, MouseEvent, ReactNode } from 'react'
import { CloseButton } from './Button'
import styles from './Modal.module.css'

interface ModalProps {
  children: ReactNode
  className?: string
  labelledBy: string
  describedBy?: string
  onClose: () => void
}

const trapFocus = (event: KeyboardEvent<HTMLDialogElement>) => {
  if (event.key !== 'Tab') return

  const elements = event.currentTarget.querySelectorAll<HTMLElement>(
    'button, a[href], input, select, textarea, [tabindex]',
  )

  const focusable = Array.from(elements).filter(
    (element) =>
      element.tabIndex >= 0 && !element.matches(':disabled') && element.getClientRects().length > 0,
  )

  const first = focusable[0]
  const last = focusable.at(-1)

  if (!first || !last) return

  if (event.shiftKey && event.target === first) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && event.target === last) {
    event.preventDefault()
    first.focus()
  }
}

export const Modal = ({
  children,
  className = '',
  labelledBy,
  describedBy,
  onClose,
}: ModalProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    dialogRef.current?.showModal()
  }, [])

  const handleClose = () => {
    dialogRef.current?.close()
  }

  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) {
      handleClose()
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className={`${styles.modal} ${className}`}
      aria-labelledby={labelledBy}
      aria-describedby={describedBy}
      onClose={onClose}
      onKeyDown={trapFocus}
      onClick={handleBackdropClick}
    >
      <div className={`card-surface ${styles.modalCard}`}>
        <CloseButton className={styles.closeButton} label='Закрыть окно' onClick={handleClose} />

        <div className={styles.body}>{children}</div>
      </div>
    </dialog>
  )
}
