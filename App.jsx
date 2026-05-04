.wrapper {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.inputRow {
  display: flex;
  gap: 8px;
  align-items: center;
}

.input {
  flex: 1;
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  color: var(--text);
  font-size: 15px;
  padding: 10px 14px;
  outline: none;
  transition: border-color var(--transition);
}

.input::placeholder {
  color: var(--text-faint);
}

.input:focus {
  border-color: var(--accent);
}

.addBtn {
  width: 40px;
  height: 40px;
  background: var(--accent);
  color: #0e0e0e;
  border-radius: var(--radius);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  font-weight: 700;
}

.addBtn:hover {
  background: var(--accent-dim);
  transform: scale(1.05);
}

.addBtn:active {
  transform: scale(0.97);
}

.priorities {
  display: flex;
  align-items: center;
  gap: 6px;
}

.label {
  font-size: 12px;
  color: var(--text-muted);
  letter-spacing: 0.05em;
  text-transform: uppercase;
  margin-right: 4px;
}

.pill {
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  font-weight: 500;
  padding: 3px 10px;
  border-radius: 20px;
  border: 1px solid transparent;
  color: var(--text-muted);
  background: var(--surface-2);
}

.pill:hover {
  color: var(--text);
}

.low { border-color: #2ed573; }
.low.active { background: rgba(46,213,115,0.15); color: #2ed573; }

.medium { border-color: #ffa502; }
.medium.active { background: rgba(255,165,2,0.15); color: #ffa502; }

.high { border-color: #ff4757; }
.high.active { background: rgba(255,71,87,0.15); color: #ff4757; }
