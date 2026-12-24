import styles from './Skeleton.module.css'

interface SkeletonProps {
  className?: string
}

export const Skeleton = ({ className = '' }: SkeletonProps) => {
  return <span className={`${styles.skeleton} ${className}`} aria-hidden='true' />
}
