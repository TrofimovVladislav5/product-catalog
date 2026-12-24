import { CloudOff, SearchX } from 'lucide-react'
import { Button } from '../ui/Button'
import styles from './CatalogStatus.module.css'

type CatalogStatusProps = { status: 'error'; onRetry: () => void } | { status: 'no-results' }

const MESSAGES = {
  error: {
    Icon: CloudOff,
    title: 'Не удалось загрузить товары',
    description: 'Попробуйте повторить запрос',
  },
  'no-results': {
    Icon: SearchX,
    title: 'Ничего не найдено',
    description: 'Попробуйте изменить поисковый запрос',
  },
}

export const CatalogStatus = (props: CatalogStatusProps) => {
  const { Icon, title, description } = MESSAGES[props.status]

  return (
    <div className={styles.status}>
      <Icon className={styles.icon} aria-hidden='true' />

      <div className={styles.content} role={props.status === 'error' ? 'alert' : 'status'}>
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.description}>{description}</p>
      </div>

      {props.status === 'error' && (
        <Button className={styles.retryButton} onClick={props.onRetry}>
          Повторить
        </Button>
      )}
    </div>
  )
}
