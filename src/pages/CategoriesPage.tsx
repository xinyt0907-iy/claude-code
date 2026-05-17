import { useState, useEffect } from 'react'
import Header from '../components/Header'
import CategoryCard from '../components/CategoryCard'
import {
  getAllCategories,
  createCategory,
  deleteCategory,
  renameCategory,
  getItemsByCategory,
  type Category,
} from '../db'

export default function CategoriesPage() {
  const [categories, setCategories] = useState<(Category & { count: number })[]>(
    []
  )
  const [showNew, setShowNew] = useState(false)
  const [newName, setNewName] = useState('')

  const load = async () => {
    const cats = await getAllCategories()
    const withCounts = await Promise.all(
      cats.map(async (c) => {
        const items = await getItemsByCategory(c.id)
        return { ...c, count: items.length }
      })
    )
    setCategories(withCounts)
  }

  useEffect(() => {
    load()
  }, [])

  const handleCreate = async () => {
    if (newName.trim()) {
      await createCategory(newName.trim())
      setNewName('')
      setShowNew(false)
      load()
    }
  }

  const handleDelete = async (id: number) => {
    await deleteCategory(id)
    load()
  }

  const handleRename = async (id: number, name: string) => {
    await renameCategory(id, name)
    load()
  }

  return (
    <div style={{ minHeight: '100%', background: 'var(--bg)' }}>
      <Header title="查看分类" />

      <div
        style={{
          padding: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        {categories.length === 0 && !showNew && (
          <div
            style={{
              textAlign: 'center',
              padding: '48px 16px',
              color: 'var(--text-secondary)',
              fontSize: 15,
            }}
          >
            还没有分类，点击下方按钮新建
          </div>
        )}

        {categories.map((cat) => (
          <CategoryCard
            key={cat.id}
            id={cat.id}
            name={cat.name}
            count={cat.count}
            onDelete={handleDelete}
            onRename={handleRename}
          />
        ))}

        {showNew ? (
          <div
            style={{
              display: 'flex',
              gap: 8,
              background: 'var(--card)',
              borderRadius: 16,
              padding: 14,
              boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
            }}
          >
            <input
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="输入分类名称"
              autoFocus
              onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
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
              onClick={handleCreate}
              disabled={!newName.trim()}
              style={{
                padding: '10px 16px',
                borderRadius: 10,
                fontSize: 14,
                fontWeight: 500,
                background: newName.trim()
                  ? 'var(--btn-primary)'
                  : 'var(--text-placeholder)',
                color: '#fff',
                border: 'none',
                cursor: newName.trim() ? 'pointer' : 'not-allowed',
              }}
            >
              确定
            </button>
            <button
              onClick={() => setShowNew(false)}
              style={{
                padding: '10px 14px',
                borderRadius: 10,
                fontSize: 14,
                color: 'var(--text-secondary)',
                background: 'var(--bg)',
                border: 'none',
              }}
            >
              取消
            </button>
          </div>
        ) : (
          <button
            onClick={() => setShowNew(true)}
            style={{
              width: '100%',
              padding: '14px',
              borderRadius: 12,
              fontSize: 15,
              color: 'var(--text-secondary)',
              background: 'var(--card)',
              border: 'none',
              boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
              cursor: 'pointer',
            }}
          >
            ＋ 新建分类
          </button>
        )}
      </div>
    </div>
  )
}
