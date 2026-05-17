import { useState, useEffect, useCallback } from 'react'
import { useParams } from 'react-router-dom'
import Header from '../components/Header'
import { getItemById, updateAnnotation, updateSentences, updateTitle, type SavedItem } from '../db'

function formatTime(ts: number): string {
  const d = new Date(ts)
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`
}

export default function ItemDetailPage() {
  const { id } = useParams<{ id: string }>()
  const [item, setItem] = useState<SavedItem | null>(null)
  const [title, setTitle] = useState('')
  const [paragraphs, setParagraphs] = useState<string[]>([])
  const [annotation, setAnnotation] = useState('')
  const [saved, setSaved] = useState('')

  useEffect(() => {
    if (!id) return
    getItemById(Number(id)).then((data) => {
      if (data) {
        setItem(data)
        setTitle(data.title)
        setParagraphs(data.sentences)
        setAnnotation(data.annotation)
      }
    })
  }, [id])

  const saveTitle = useCallback(async () => {
    if (!id) return
    await updateTitle(Number(id), title.trim())
    setSaved('title')
    setTimeout(() => setSaved(''), 1500)
  }, [id, title])

  const saveParagraphs = useCallback(async () => {
    if (!id) return
    await updateSentences(Number(id), paragraphs)
    setSaved('paragraphs')
    setTimeout(() => setSaved(''), 1500)
  }, [id, paragraphs])

  const saveAnnotation = useCallback(async () => {
    if (!id) return
    await updateAnnotation(Number(id), annotation)
    setSaved('annotation')
    setTimeout(() => setSaved(''), 1500)
  }, [id, annotation])

  const editParagraph = (i: number, text: string) => {
    setParagraphs((prev) => {
      const next = [...prev]
      next[i] = text
      return next
    })
  }

  if (!item) {
    return (
      <div style={{ minHeight: '100%', background: 'var(--bg)' }}>
        <Header title="加载中..." />
      </div>
    )
  }

  return (
    <div style={{ minHeight: '100%', background: 'var(--bg)', paddingBottom: 24 }}>
      <Header title={title || '详情'} />

      <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: 20 }}>
        {/* screenshot thumbnail */}
        {item.screenshotThumbnail && (
          <img
            src={item.screenshotThumbnail}
            alt="原始截图"
            style={{
              width: '100%',
              borderRadius: 12,
              maxHeight: 200,
              objectFit: 'contain',
              background: '#000',
            }}
          />
        )}

        {/* meta */}
        <div
          style={{
            display: 'flex',
            gap: 16,
            fontSize: 13,
            color: 'var(--text-secondary)',
          }}
        >
          <span>保存时间：{formatTime(item.createdAt)}</span>
          {item.isPinned && <span style={{ color: 'var(--accent)' }}>📌 已置顶</span>}
        </div>

        {/* editable title */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
              标题
            </span>
            <button
              onClick={saveTitle}
              style={{
                padding: '4px 12px',
                borderRadius: 8,
                fontSize: 12,
                fontWeight: 500,
                background: saved === 'title' ? '#4CAF50' : 'var(--btn-primary)',
                color: '#fff',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              {saved === 'title' ? '已保存' : '保存'}
            </button>
          </div>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{
              width: '100%',
              padding: '10px 14px',
              background: 'var(--card)',
              borderRadius: 12,
              boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
              fontSize: 17,
              fontWeight: 500,
              color: 'var(--text)',
              border: 'none',
              outline: 'none',
              fontFamily: 'inherit',
            }}
          />
        </div>

        {/* editable paragraphs */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
              正文
            </span>
            <button
              onClick={saveParagraphs}
              style={{
                padding: '6px 14px',
                borderRadius: 8,
                fontSize: 13,
                fontWeight: 500,
                background: saved === 'paragraphs' ? '#4CAF50' : 'var(--btn-primary)',
                color: '#fff',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              {saved === 'paragraphs' ? '已保存' : '保存修改'}
            </button>
          </div>

          {paragraphs.map((p, i) => (
            <textarea
              key={i}
              value={p}
              onChange={(e) => editParagraph(i, e.target.value)}
              rows={2}
              style={{
                width: '100%',
                padding: '14px 16px',
                background: 'var(--card)',
                borderRadius: 12,
                boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
                fontSize: 15,
                lineHeight: 1.6,
                color: 'var(--text)',
                border: 'none',
                outline: 'none',
                resize: 'vertical',
                fontFamily: 'inherit',
              }}
              onInput={(e) => {
                const el = e.currentTarget
                el.style.height = 'auto'
                el.style.height = el.scrollHeight + 'px'
              }}
            />
          ))}
        </div>

        {/* divider */}
        <div style={{ height: 1, background: 'var(--divider)' }} />

        {/* annotation */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
              ✏️ 批注
            </span>
            <button
              onClick={saveAnnotation}
              style={{
                padding: '6px 14px',
                borderRadius: 8,
                fontSize: 13,
                fontWeight: 500,
                background: saved === 'annotation' ? '#4CAF50' : 'var(--btn-primary)',
                color: '#fff',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              {saved === 'annotation' ? '已保存' : '保存批注'}
            </button>
          </div>
          <textarea
            value={annotation}
            onChange={(e) => setAnnotation(e.target.value)}
            placeholder="在这里写下你的想法..."
            rows={4}
            style={{
              width: '100%',
              padding: '14px',
              borderRadius: 12,
              background: 'var(--card)',
              boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
              fontSize: 15,
              lineHeight: 1.6,
              color: 'var(--text)',
              border: 'none',
              outline: 'none',
              resize: 'vertical',
              fontFamily: 'inherit',
            }}
          />
        </div>
      </div>
    </div>
  )
}
