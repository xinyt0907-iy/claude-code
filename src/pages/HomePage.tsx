import { useEffect } from 'react'
import HomeCard from '../components/HomeCard'
import { preloadWorker } from '../utils/ocr'

export default function HomePage() {
  useEffect(() => {
    // 后台预加载OCR引擎，打开首页就开始加载
    preloadWorker()
  }, [])

  return (
    <div
      style={{
        minHeight: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '32px 16px',
        gap: 32,
      }}
    >
      <div style={{ textAlign: 'center' }}>
        <h1
          style={{
            fontSize: 28,
            fontWeight: 700,
            color: 'var(--text)',
            lineHeight: 1.3,
            margin: 0,
          }}
        >
          截图提取文字
        </h1>
        <p
          style={{
            fontSize: 13,
            color: 'var(--text-secondary)',
            marginTop: 6,
          }}
        >
          截图中的文字，轻松提取与整理
        </p>
      </div>

      <div
        style={{
          display: 'flex',
          gap: 12,
          width: '100%',
          maxWidth: 400,
        }}
      >
        <HomeCard emoji="➕" label="选取截图" to="/ocr" />
        <HomeCard emoji="📁" label="查看分类" to="/categories" />
      </div>
    </div>
  )
}
