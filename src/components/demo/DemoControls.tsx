import { Button } from '../ui/Button'
import { DEMO_MODES } from '../../utils/modes'
import type { DemoMode } from '../../types'
import styles from './DemoControls.module.css'

interface DemoControlsProps {
  mode: DemoMode
  onModeChange: (mode: DemoMode) => void
}

export const DemoControls = ({ mode, onModeChange }: DemoControlsProps) => {
  return (
    <div className={styles.demoControls}>
      <span>Демонстрационные режимы</span>

      <div className={styles.controls} role='group' aria-label='Режим загрузки товаров'>
        {DEMO_MODES.map(({ value, label }) => (
          <Button
            key={value}
            className={styles.modeButton}
            aria-pressed={mode === value}
            onClick={() => onModeChange(value)}
          >
            {label}
          </Button>
        ))}
      </div>
    </div>
  )
}
