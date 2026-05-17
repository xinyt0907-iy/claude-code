import { createWorker, type Worker } from 'tesseract.js'

let worker: Worker | null = null
let preloading = false
let preloadPromise: Promise<Worker> | null = null

export function preloadWorker(): void {
  if (worker || preloading) return
  preloading = true
  preloadPromise = createWorker('chi_sim')
  preloadPromise.then((w) => {
    worker = w
    preloading = false
  }).catch(() => {
    preloading = false
    preloadPromise = null
  })
}

async function getWorker(): Promise<Worker> {
  if (worker) return worker
  if (preloadPromise) return preloadPromise
  worker = await createWorker('chi_sim')
  return worker
}

export interface OcrResult {
  sentences: string[]
  fullText: string
}

export async function recognizeImage(
  file: File,
  onProgress?: (pct: number) => void
): Promise<OcrResult> {
  onProgress?.(5)
  const w = await getWorker()
  onProgress?.(30)
  const imageUrl = URL.createObjectURL(file)
  try {
    const {
      data: { text },
    } = await w.recognize(imageUrl)
    onProgress?.(100)
    const fullText = text.trim()
    const sentences = splitSentences(fullText)
    return { sentences, fullText }
  } finally {
    URL.revokeObjectURL(imageUrl)
  }
}

function splitSentences(text: string): string[] {
  const result: string[] = []
  const lines = text.split(/\n+/)
  for (const line of lines) {
    const trimmed = line.trim()
    if (!trimmed) continue
    // 仅以句号、感叹号、问号、分号作为句子结束符
    // 逗号、冒号、书名号、引号不分割
    const parts = trimmed.split(/(?<=[。！？；.!?;])/)
    for (const part of parts) {
      const s = part.trim()
      if (s.length > 0) result.push(s)
    }
  }
  // 合并过短的片段到上一句
  const merged: string[] = []
  for (const s of result) {
    if (merged.length > 0 && merged[merged.length - 1].length < 4) {
      merged[merged.length - 1] += s
    } else {
      merged.push(s)
    }
  }
  return merged.filter((s) => s.length > 0)
}

export async function terminateWorker(): Promise<void> {
  if (worker) {
    await worker.terminate()
    worker = null
  }
}
