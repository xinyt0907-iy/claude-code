import { useState, useEffect } from 'react'
import { getAllCategories, createCategory, type Category } from '../db'

interface Props {
  open: boolean
  selectedCount: number
  onSave: (title: string, categoryId: number) => void
  onClose: () => void
}

export default function SaveDialog({
  open,
  selectedCount,
  onSave,
  onClose,
}: Props) {
  const [title, setTitle] = useState('')
  const [categories, setCategories] = useState<Category[]>([])
  const [selectedCid, setSelectedCid] = useState<number | null>(null)
  const [newCatName, setNewCatName] = useState('')
  const [isCreating, setIsCreating] = useState(false)

  useEffect(() => {
    if (open) {
      setTitle('')
      setNewCatName('')
      setIsCreating(false)
      getAllCategories().then((cats) => {
        setCategories(cats)
        setSelectedCid(cats.length > 0 ? cats[0].id : null)
      })
    }
  }, [open])

  if (!open) return null

  const canSave = !!selectedCid || newCatName.trim().length > 0

  const handleSave = async () => {
    if (selectedCid) {
      onSave(title.trim(), selectedCid)
    } else if (newCatName.trim()) {
      const cid = await createCategory(newCatName.trim())
      onSave(title.trim(), cid)
    }
  }

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 50,
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
        background: 'rgba(0,0,0,0.3)',
      }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: 480,
          background: 'var(--card)',
          borderRadius: '16px 16px 0 0',
          padding: '24px 16px 32px',
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
          animation: 'slideUp 0.25s ease',
        }}
      >
        <div style={{ fontSize: 17, fontWeight: 600, color: 'var(--text)' }}>
          保存 {selectedCount} 句话
        </div>

        {/* title field */}
        <div>
          <label style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 6, display: 'block' }}>
            标题（可选）
          </label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="给这段文字取个名字"
            style={{
              width: '100%',
              padding: '10px 14px',
              background: 'var(--bg)',
              borderRadius: 10,
              fontSize: 15,
              color: 'var(--text)',
            }}
          />
        </div>

        {/* category selector */}
        <div>
          <label style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 6, display: 'block' }}>
            选择分类
          </label>

          {categories.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setSelectedCid(cat.id)
                    setIsCreating(false)
                    setNewCatName('')
                  }}
                  style={{
                    padding: '8px 14px',
                    borderRadius: 10,
                    fontSize: 14,
                    background: selectedCid === cat.id && !isCreating ? 'var(--btn-primary)' : 'var(--bg)',
                    color: selectedCid === cat.id && !isCreating ? '#fff' : 'var(--text)',
                    fontWeight: selectedCid === cat.id && !isCreating ? 500 : 400,
                    border: 'none',
                    cursor: 'pointer',
                  }}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          )}

          {isCreating ? (
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                value={newCatName}
                onChange={(e) => setNewCatName(e.target.value)}
                placeholder="输入新分类名称"
                autoFocus
                onKeyDown={(e) => e.key === 'Enter' && canSave && handleSave()}
                style={{
                  flex: 1,
                  padding: '10px 14px',
                  background: 'var(--bg)',
                  borderRadius: 10,
                  fontSize: 15,
                  color: 'var(--text)',
                }}
              />
              <button
                onClick={() => {
                  setIsCreating(false)
                  setNewCatName('')
                  if (categories.length > 0) setSelectedCid(categories[0].id)
                }}
                style={{
                  padding: '10px 14px',
                  borderRadius: 10,
                  fontSize: 14,
                  color: 'var(--text-secondary)',
                  background: 'var(--bg)',
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                取消
              </button>
            </div>
          ) : (
            <button
              onClick={() => {
                setIsCreating(true)
                setSelectedCid(null)
              }}
              style={{
                padding: '10px 14px',
                borderRadius: 10,
                fontSize: 14,
                color: 'var(--text-secondary)',
                background: 'var(--bg)',
                border: 'none',
                width: '100%',
                textAlign: 'center',
                cursor: 'pointer',
              }}
            >
              ＋ 新建分类
            </button>
          )}
        </div>

        {/* action buttons */}
        <div style={{ display: 'flex', gap: 10, marginTop: 4 }}>
          <button
            onClick={onClose}
            style={{
              flex: 1,
              padding: '12px',
              borderRadius: 10,
              fontSize: 15,
              background: 'var(--bg)',
              color: 'var(--text)',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            取消
          </button>
          <button
            onClick={handleSave}
            disabled={!canSave}
            style={{
              flex: 1,
              padding: '12px',
              borderRadius: 10,
              fontSize: 15,
              fontWeight: 500,
              background: canSave ? 'var(--btn-primary)' : 'var(--text-placeholder)',
              color: '#fff',
              border: 'none',
              cursor: canSave ? 'pointer' : 'not-allowed',
            }}
          >
            💾 保存
          </button>
        </div>
      </div>

      <style>{`
        @keyframes slideUp {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}
