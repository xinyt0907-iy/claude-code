import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import SentenceSelector from '../components/SentenceSelector'
import SaveDialog from '../components/SaveDialog'
import { recognizeImage } from '../utils/ocr'
import { saveItem } from '../db'

export default function OcrPage() {
  const navigate = useNavigate()
  const fileRef = useRef<HTMLInputElement>(null)

  const [imageUrl, setImageUrl] = useState<string | null>(null)
  const [sentences, setSentences] = useState<string[]>([])
  const [selected, setSelected] = useState<Set<number>>(new Set())
  const [loading, setLoading] = useState(false)
  const [progressPct, setProgressPct] = useState(0)
  const [showSave, setShowSave] = useState(false)
  const [error, setError] = useState('')

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setError('')
    setSentences([])
    setSelected(new Set())
    setImageUrl(URL.createObjectURL(file))
    setLoading(true)
    setProgressPct(0)

    try {
      const result = await recognizeImage(file, (pct) => setProgressPct(pct))
      setSentences(result.sentences)
    } catch (err) {
      setError('识别失败，请重试')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const toggleSelect = (i: number) => {
    setSelected((prev) => {
      const next = new Set(prev)
      if (next.has(i)) next.delete(i)
      else next.add(i)
      return next
    })
  }

  const editSentence = (i: number, text: string) => {
    setSentences((prev) => {
      const next = [...prev]
      next[i] = text
      return next
    })
  }

  const handleSave = async (title: string, categoryId: number) => {
    const sorted = [...selected].sort((a, b) => a - b)
    // 将相邻的选中句子合并为段落
    const paragraphs: string[] = []
    let group: number[] = []
    for (const idx of sorted) {
      if (group.length === 0 || idx === group[group.length - 1] + 1) {
        group.push(idx)
      } else {
        paragraphs.push(group.map((i) => sentences[i]).join(''))
        group = [idx]
      }
    }
    if (group.length > 0) {
      paragraphs.push(group.map((i) => sentences[i]).join(''))
    }

    await saveItem({
      title: title || `未命名 - ${new Date().toLocaleDateString()}`,
      sentences: paragraphs,
      categoryId,
      screenshotThumbnail: imageUrl || '',
    })

    setShowSave(false)
    navigate('/categories')
  }

  return (
    <div style={{ minHeight: '100%', background: 'var(--bg)' }}>
      <Header title="选取截图" />

      <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: 20 }}>
        {/* upload area */}
        {!imageUrl && (
          <button
            onClick={() => fileRef.current?.click()}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 10,
              padding: '40px 20px',
              border: '2px dashed var(--divider)',
              borderRadius: 16,
              background: 'var(--card)',
              cursor: 'pointer',
              width: '100%',
            }}
          >
            <span style={{ fontSize: 36 }}>➕</span>
            <span style={{ fontSize: 15, color: 'var(--text-secondary)' }}>
              点击选取截图
            </span>
          </button>
        )}

        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          onChange={handleFile}
          style={{ display: 'none' }}
        />

        {/* image preview */}
        {imageUrl && (
          <div style={{ position: 'relative' }}>
            <img
              src={imageUrl}
              alt="截图"
              style={{
                width: '100%',
                borderRadius: 12,
                maxHeight: 240,
                objectFit: 'contain',
                background: '#000',
              }}
            />
            <button
              onClick={() => {
                setImageUrl(null)
                setSentences([])
                setSelected(new Set())
              }}
              style={{
                position: 'absolute',
                top: 8,
                right: 8,
                background: 'rgba(0,0,0,0.5)',
                color: '#fff',
                width: 28,
                height: 28,
                borderRadius: 14,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 14,
                border: 'none',
                cursor: 'pointer',
              }}
            >
              ✕
            </button>
          </div>
        )}

        {/* loading */}
        {loading && (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 12,
              padding: '32px 16px',
            }}
          >
            <div
              style={{
                width: 28,
                height: 28,
                border: '3px solid var(--divider)',
                borderTopColor: 'var(--accent)',
                borderRadius: '50%',
                animation: 'spin 0.8s linear infinite',
              }}
            />
            <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
              {progressPct < 100 ? '正在识别文字...' : '处理完成'}
            </span>
          </div>
        )}

        {/* error */}
        {error && (
          <div
            style={{
              textAlign: 'center',
              padding: 12,
              color: 'var(--danger)',
              fontSize: 14,
            }}
          >
            {error}
          </div>
        )}

        {/* sentences */}
        {sentences.length > 0 && !loading && (
          <>
            <div
              style={{
                fontSize: 13,
                color: 'var(--text-secondary)',
                padding: '4px 0',
              }}
            >
              识别结果可能不完全准确，点击文字可直接修改
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <span style={{ fontSize: 15, fontWeight: 500, color: 'var(--text)' }}>
                共 {sentences.length} 句（{selected.size} 句已选）
              </span>
              <button
                onClick={() =>
                  setSelected(
                    selected.size === sentences.length
                      ? new Set()
                      : new Set(sentences.map((_, i) => i))
                  )
                }
                style={{
                  fontSize: 13,
                  color: 'var(--text-secondary)',
                  border: 'none',
                  background: 'none',
                  cursor: 'pointer',
                }}
              >
                {selected.size === sentences.length ? '取消全选' : '全选'}
              </button>
            </div>

            <SentenceSelector
              sentences={sentences}
              selected={selected}
              onToggle={toggleSelect}
              onEdit={editSentence}
            />

            <button
              disabled={selected.size === 0}
              onClick={() => setShowSave(true)}
              style={{
                width: '100%',
                padding: '14px',
                borderRadius: 10,
                fontSize: 15,
                fontWeight: 500,
                background:
                  selected.size === 0
                    ? 'var(--text-placeholder)'
                    : 'var(--btn-primary)',
                color: '#fff',
                border: 'none',
                cursor: selected.size === 0 ? 'not-allowed' : 'pointer',
              }}
            >
              💾 保存选中句子
            </button>
          </>
        )}

        <SaveDialog
          open={showSave}
          selectedCount={selected.size}
          onSave={handleSave}
          onClose={() => setShowSave(false)}
        />
      </div>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}
