import { useNavigate } from 'react-router-dom'

interface Props {
  id: number
  title: string
  sentences: string[]
  isPinned: boolean
  hasAnnotation: boolean
  createdAt: number
  onTogglePin: (id: number) => void
  onDelete: (id: number) => void
}

function formatTime(ts: number): string {
  const d = new Date(ts)
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`
}

export default function SavedItemCard({
  id,
  title,
  sentences,
  isPinned,
  hasAnnotation,
  createdAt,
  onTogglePin,
  onDelete,
}: Props) {
  const navigate = useNavigate()
  const preview = sentences.slice(0, 2).join(' / ')

  return (
    <div
      onClick={() => navigate(`/item/${id}`)}
      style={{
        background: 'var(--card)',
        borderRadius: 12,
        boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
        padding: '14px 16px',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        borderLeft: isPinned ? '3px solid var(--accent)' : '3px solid transparent',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flex: 1, minWidth: 0 }}>
          {isPinned && <span style={{ fontSize: 14 }}>📌</span>}
          <span
            style={{
              fontSize: 17,
              fontWeight: 500,
              color: 'var(--text)',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {title}
          </span>
        </div>
        <div style={{ display: 'flex', gap: 2 }} onClick={(e) => e.stopPropagation()}>
          <button
            onClick={() => onTogglePin(id)}
            style={{
              padding: '6px 8px',
              fontSize: 14,
              color: isPinned ? 'var(--accent)' : 'var(--text-placeholder)',
              borderRadius: 8,
            }}
          >
            📌
          </button>
          <button
            onClick={() => {
              if (confirm('确定删除这条记录？')) onDelete(id)
            }}
            style={{
              padding: '6px 8px',
              fontSize: 14,
              color: 'var(--text-placeholder)',
              borderRadius: 8,
            }}
          >
            🗑️
          </button>
        </div>
      </div>

      <p
        style={{
          fontSize: 13,
          lineHeight: 1.5,
          color: 'var(--text-secondary)',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
          margin: 0,
        }}
      >
        {preview}
      </p>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: 11,
          color: 'var(--text-placeholder)',
        }}
      >
        <span>{formatTime(createdAt)}</span>
        {hasAnnotation && <span>✏️ 有批注</span>}
      </div>
    </div>
  )
}
