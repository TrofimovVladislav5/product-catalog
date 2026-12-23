import type { ButtonHTMLAttributes } from 'react';
import styles from './Button.module.css'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

export const Button = ({
  children,
  className = "",
  ...props
}: ButtonProps) => {
  return (
    <button 
        className={`${styles.button} ${className}`} 
        {...props}>
      {children}
    </button>
  );
}