import { useEffect, useRef } from 'react'
import type { ReactNode, MouseEvent } from 'react'
import { X } from 'lucide-react'
import { Card } from '../Card'
import { Button } from '../Button'
import styles from './Modal.module.css'

interface ModalProps {
  children: ReactNode
  className?: string
  labelledBy: string
  onClose: () => void
}

export const Modal = ({ children, className = '', labelledBy, onClose }: ModalProps) => {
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
      onClose={onClose}
      onClick={handleBackdropClick}
    >
      <Card className={styles.modalCard}>
        <Button
          type='button'
          className={styles.closeButton}
          aria-label='Закрыть окно'
          onClick={handleClose}
        >
          <X aria-hidden='true' />
        </Button>
        {children}
      </Card>
    </dialog>
  )
}
