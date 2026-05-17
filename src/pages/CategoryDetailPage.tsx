import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import Header from '../components/Header'
import SavedItemCard from '../components/SavedItemCard'
import {
  getItemsByCategory,
  getAllCategories,
  deleteItem,
  togglePin,
  type SavedItem,
} from '../db'

export default function CategoryDetailPage() {
  const { id } = useParams<{ id: string }>()
  const [items, setItems] = useState<SavedItem[]>([])
  const [catName, setCatName] = useState('')

  const load = async () => {
    if (!id) return
    const list = await getItemsByCategory(Number(id))
    setItems(list)
    const cats = await getAllCategories()
    const cat = cats.find((c) => c.id === Number(id))
    if (cat) setCatName(cat.name)
  }

  useEffect(() => {
    load()
  }, [id])

  const handleDelete = async (itemId: number) => {
    await deleteItem(itemId)
    load()
  }

  const handleTogglePin = async (itemId: number) => {
    await togglePin(itemId)
    load()
  }

  return (
    <div style={{ minHeight: '100%', background: 'var(--bg)' }}>
      <Header title={catName || '分类详情'} />

      <div
        style={{
          padding: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        {items.length === 0 && (
          <div
            style={{
              textAlign: 'center',
              padding: '48px 16px',
              color: 'var(--text-secondary)',
              fontSize: 15,
            }}
          >
            这个分类里还没有文字，去首页选取截图吧
          </div>
        )}

        {items.map((item) => (
          <SavedItemCard
            key={item.id}
            id={item.id}
            title={item.title}
            sentences={item.sentences}
            isPinned={item.isPinned}
            hasAnnotation={!!item.annotation}
            createdAt={item.createdAt}
            onTogglePin={handleTogglePin}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  )
}
