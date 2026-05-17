interface Props {
  sentences: string[]
  selected: Set<number>
  onToggle: (index: number) => void
  onEdit: (index: number, text: string) => void
}

export default function SentenceSelector({
  sentences,
  selected,
  onToggle,
  onEdit,
}: Props) {
  if (sentences.length === 0) {
    return (
      <div
        style={{
          textAlign: 'center',
          padding: '48px 16px',
          color: 'var(--text-secondary)',
          fontSize: 15,
        }}
      >
        未识别到文字，请换一张截图试试
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      {sentences.map((s, i) => {
        const checked = selected.has(i)
        return (
          <div
            key={i}
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: 10,
              padding: '10px 14px',
              background: checked ? '#F5F2EE' : 'var(--card)',
              borderRadius: 12,
              border: checked
                ? '1.5px solid var(--accent)'
                : '1.5px solid transparent',
              boxShadow: checked ? 'none' : '0 1px 3px rgba(0,0,0,0.04)',
              transition: 'all 0.15s ease',
            }}
          >
            {/* checkbox */}
            <button
              onClick={() => onToggle(i)}
              style={{
                flexShrink: 0,
                width: 22,
                height: 22,
                borderRadius: 6,
                border: checked ? 'none' : '2px solid var(--text-placeholder)',
                background: checked ? 'var(--accent)' : 'transparent',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 13,
                color: '#fff',
                marginTop: 3,
                cursor: 'pointer',
                padding: 0,
              }}
            >
              {checked ? '✓' : ''}
            </button>

            {/* editable text */}
            <textarea
              value={s}
              onChange={(e) => onEdit(i, e.target.value)}
              rows={1}
              style={{
                flex: 1,
                fontSize: 15,
                lineHeight: 1.6,
                color: 'var(--text)',
                wordBreak: 'break-word',
                border: 'none',
                outline: 'none',
                background: 'transparent',
                resize: 'none',
                minHeight: 24,
                fontFamily: 'inherit',
                padding: 0,
              }}
              onInput={(e) => {
                const el = e.currentTarget
                el.style.height = 'auto'
                el.style.height = el.scrollHeight + 'px'
              }}
            />
          </div>
        )
      })}
    </div>
  )
}
