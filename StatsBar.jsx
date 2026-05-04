.bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.tabs {
  display: flex;
  gap: 2px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 3px;
}

.tab {
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  padding: 5px 12px;
  border-radius: 1px;
  color: var(--text-muted);
  display: flex;
  align-items: center;
  gap: 6px;
  transition: var(--transition);
}

.tab:hover {
  color: var(--text);
}

.tab.active {
  background: var(--accent);
  color: #0e0e0e;
}

.count {
  font-size: 10px;
  font-weight: 700;
  opacity: 0.8;
}

.clearBtn {
  font-size: 12px;
  color: var(--text-faint);
  letter-spacing: 0.04em;
  padding: 5px 10px;
  border: 1px solid var(--border);
  border-radius: var(--radius);
}

.clearBtn:hover {
  color: var(--danger);
  border-color: var(--danger);
  background: rgba(255,71,87,0.06);
}
