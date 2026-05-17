import { useNavigate } from 'react-router-dom'

interface Props {
  id: number
  name: string
  count: number
  onDelete: (id: number) => void
  onRename: (id: number, name: string) => void
}

export default function CategoryCard({
  id,
  name,
  count,
  onDelete,
  onRename,
}: Props) {
  const navigate = useNavigate()

  return (
    <div
      onClick={() => navigate(`/category/${id}`)}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: 'var(--card)',
        borderRadius: 16,
        boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
        padding: '16px',
        cursor: 'pointer',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flex: 1 }}>
        <span style={{ fontSize: 28 }}>📁</span>
        <div>
          <div style={{ fontSize: 17, fontWeight: 500, color: 'var(--text)' }}>
            {name}
          </div>
          <div
            style={{
              fontSize: 13,
              color: 'var(--text-secondary)',
              marginTop: 2,
            }}
          >
            {count} 条记录
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 4 }} onClick={(e) => e.stopPropagation()}>
        <button
          onClick={() => {
            const newName = prompt('修改分类名称', name)
            if (newName && newName.trim()) onRename(id, newName.trim())
          }}
          style={{
            padding: '8px 10px',
            fontSize: 13,
            color: 'var(--text-secondary)',
            borderRadius: 10,
          }}
        >
          ✏️
        </button>
        <button
          onClick={() => {
            if (confirm(`确定删除「${name}」？分类内所有文字也会被删除。`)) {
              onDelete(id)
            }
          }}
          style={{
            padding: '8px 10px',
            fontSize: 13,
            color: 'var(--text-secondary)',
            borderRadius: 10,
          }}
        >
          🗑️
        </button>
      </div>
    </div>
  )
}
