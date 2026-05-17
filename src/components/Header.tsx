import { useNavigate } from 'react-router-dom'

interface Props {
  title: string
}

export default function Header({ title }: Props) {
  const navigate = useNavigate()

  return (
    <header
      style={{
        height: 48,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'sticky',
        top: 0,
        background: 'var(--bg)',
        zIndex: 10,
        padding: '0 var(--spacing-lg, 16px)',
      }}
    >
      <button
        onClick={() => navigate(-1)}
        style={{
          position: 'absolute',
          left: 16,
          fontSize: 20,
          color: 'var(--text)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 36,
          height: 36,
          borderRadius: 10,
        }}
      >
        ←
      </button>
      <span
        style={{
          fontSize: 17,
          fontWeight: 600,
          color: 'var(--text)',
        }}
      >
        {title}
      </span>
    </header>
  )
}
