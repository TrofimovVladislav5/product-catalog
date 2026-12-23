import type { HTMLAttributes } from 'react';
import styles from './Card.module.css'

interface CardProps extends HTMLAttributes<HTMLElement> {
    as?: "div" | "section" | "article";
}

export const Card = ({
    children,
    className = "",
    as: Tag = "div",
    ...props
}: CardProps) => {
    return (
        <Tag 
            className={`${styles.card} ${className}`}
            {...props}
        >
            {children}
        </Tag>
    )
}