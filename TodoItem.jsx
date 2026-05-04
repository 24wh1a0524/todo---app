import styles from './StatsBar.module.css'

export default function StatsBar({ total, done }) {
  const pct = total === 0 ? 0 : Math.round((done / total) * 100)

  return (
    <div className={styles.stats}>
      <div className={styles.progressWrap}>
        <div className={styles.progressBar}>
          <div className={styles.progressFill} style={{ width: `${pct}%` }} />
        </div>
        <span className={styles.pct}>{pct}%</span>
      </div>
      <span className={styles.summary}>
        {done} of {total} done
      </span>
    </div>
  )
}
