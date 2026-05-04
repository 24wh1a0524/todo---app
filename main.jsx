import { useState } from 'react'
import styles from './TodoItem.module.css'

const PRIORITY_COLORS = {
  low: '#2ed573',
  medium: '#ffa502',
  high: '#ff4757',
}

export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false)
  const [editValue, setEditValue] = useState(todo.text)

  const commitEdit = () => {
    const trimmed = editValue.trim()
    if (trimmed && trimmed !== todo.text) onEdit(todo.id, trimmed)
    setEditing(false)
  }

  const handleKey = (e) => {
    if (e.key === 'Enter') commitEdit()
    if (e.key === 'Escape') { setEditValue(todo.text); setEditing(false) }
  }

  return (
    <div className={`${styles.item} ${todo.done ? styles.done : ''}`}>
      <div
        className={styles.priorityBar}
        style={{ background: PRIORITY_COLORS[todo.priority] }}
      />

      <button
        className={styles.checkbox}
        onClick={() => onToggle(todo.id)}
        aria-label={todo.done ? 'Mark undone' : 'Mark done'}
      >
        {todo.done && (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </button>

      <div className={styles.content}>
        {editing ? (
          <input
            className={styles.editInput}
            value={editValue}
            autoFocus
            onChange={e => setEditValue(e.target.value)}
            onBlur={commitEdit}
            onKeyDown={handleKey}
            maxLength={120}
          />
        ) : (
          <span
            className={styles.text}
            onDoubleClick={() => !todo.done && setEditing(true)}
            title={todo.done ? '' : 'Double-click to edit'}
          >
            {todo.text}
          </span>
        )}
        <span className={styles.meta}>
          <span className={styles.priorityBadge} style={{ color: PRIORITY_COLORS[todo.priority] }}>
            {todo.priority}
          </span>
          <span className={styles.date}>{todo.createdAt}</span>
        </span>
      </div>

      <div className={styles.actions}>
        {!todo.done && (
          <button
            className={styles.editBtn}
            onClick={() => setEditing(true)}
            aria-label="Edit"
            title="Edit task"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M9.5 2.5l2 2L4 12H2v-2L9.5 2.5z" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        )}
        <button
          className={styles.deleteBtn}
          onClick={() => onDelete(todo.id)}
          aria-label="Delete"
          title="Delete task"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M2 3.5h10M5.5 3.5V2.5h3v1M5 5.5l.5 5M9 5.5l-.5 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </div>
  )
}
