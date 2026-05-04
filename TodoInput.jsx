.item {
  display: flex;
  align-items: center;
  gap: 12px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 12px 14px;
  animation: slideIn 0.22s ease;
  transition: background var(--transition), border-color var(--transition), opacity var(--transition);
  position: relative;
  overflow: hidden;
}

.item:hover {
  border-color: #444;
  background: var(--surface-2);
}

.item:hover .actions {
  opacity: 1;
}

.done {
  opacity: 0.45;
}

.priorityBar {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 3px;
  border-radius: 2px 0 0 2px;
}

.checkbox {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  border: 2px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: var(--done);
  transition: border-color var(--transition), background var(--transition);
  margin-left: 6px;
}

.checkbox:hover {
  border-color: var(--accent);
}

.done .checkbox {
  background: rgba(46,213,115,0.15);
  border-color: var(--done);
}

.content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.text {
  font-size: 15px;
  font-weight: 400;
  color: var(--text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  cursor: default;
}

.done .text {
  text-decoration: line-through;
  color: var(--text-muted);
}

.meta {
  display: flex;
  align-items: center;
  gap: 10px;
}

.priorityBadge {
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.date {
  font-size: 11px;
  color: var(--text-faint);
}

.editInput {
  background: var(--bg);
  border: 1px solid var(--accent);
  border-radius: var(--radius);
  color: var(--text);
  font-size: 15px;
  padding: 2px 8px;
  outline: none;
  width: 100%;
}

.actions {
  display: flex;
  gap: 4px;
  opacity: 0;
  transition: opacity var(--transition);
}

.editBtn,
.deleteBtn {
  width: 30px;
  height: 30px;
  border-radius: var(--radius);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-muted);
}

.editBtn:hover {
  background: rgba(232,255,71,0.1);
  color: var(--accent);
}

.deleteBtn:hover {
  background: rgba(255,71,87,0.1);
  color: var(--danger);
}
