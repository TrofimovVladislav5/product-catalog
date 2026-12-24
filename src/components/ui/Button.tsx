import { X } from 'lucide-react'
import type { ButtonHTMLAttributes } from 'react'
import styles from './Button.module.css'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement>

export const Button = ({ children, className = '', type = 'button', ...props }: ButtonProps) => {
  return (
    <button type={type} className={`${styles.button} ${className}`} {...props}>
      {children}
    </button>
  )
}

interface CloseButtonProps {
  label: string
  className?: string
  onClick: () => void
}

export const CloseButton = ({ label, className = '', onClick }: CloseButtonProps) => (
  <Button className={`${styles.closeButton} ${className}`} aria-label={label} onClick={onClick}>
    <X aria-hidden='true' />
  </Button>
)
