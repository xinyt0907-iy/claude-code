import { useNavigate } from 'react-router-dom'

interface Props {
  emoji: string
  label: string
  to: string
}

export default function HomeCard({ emoji, label, to }: Props) {
  const navigate = useNavigate()

  return (
    <button
      onClick={() => navigate(to)}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
        background: 'var(--card)',
        borderRadius: 16,
        boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
        padding: '32px 24px',
        flex: 1,
        minHeight: 160,
        cursor: 'pointer',
        border: 'none',
        width: '100%',
      }}
    >
      <span style={{ fontSize: 40, lineHeight: 1 }}>{emoji}</span>
      <span
        style={{
          fontSize: 17,
          fontWeight: 500,
          color: 'var(--text)',
        }}
      >
        {label}
      </span>
    </button>
  )
}
