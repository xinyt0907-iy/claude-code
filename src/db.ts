import Dexie, { type EntityTable } from 'dexie'

export interface Category {
  id: number
  name: string
  createdAt: number
}

export interface SavedItem {
  id: number
  title: string
  sentences: string[]
  categoryId: number
  screenshotThumbnail: string
  isPinned: boolean
  annotation: string
  createdAt: number
  updatedAt: number
}

const db = new Dexie('ScreenshotTextDB') as Dexie & {
  categories: EntityTable<Category, 'id'>
  savedItems: EntityTable<SavedItem, 'id'>
}

db.version(1).stores({
  categories: '++id, &name, createdAt',
  savedItems: '++id, categoryId, isPinned, createdAt',
})

export type { Dexie }
export { db }

// --- Category helpers ---

export async function getAllCategories(): Promise<Category[]> {
  return db.categories.orderBy('createdAt').reverse().toArray()
}

export async function createCategory(name: string): Promise<number> {
  return db.categories.add({
    name,
    createdAt: Date.now(),
  })
}

export async function deleteCategory(id: number): Promise<void> {
  await db.savedItems.where('categoryId').equals(id).delete()
  await db.categories.delete(id)
}

export async function renameCategory(id: number, name: string): Promise<void> {
  await db.categories.update(id, { name })
}

// --- SavedItem helpers ---

export async function getItemsByCategory(
  categoryId: number
): Promise<SavedItem[]> {
  const items = await db.savedItems
    .where('categoryId')
    .equals(categoryId)
    .toArray()
  return items.sort((a, b) => {
    if (a.isPinned !== b.isPinned) return a.isPinned ? -1 : 1
    return b.createdAt - a.createdAt
  })
}

export async function saveItem(item: {
  title: string
  sentences: string[]
  categoryId: number
  screenshotThumbnail: string
}): Promise<number> {
  const now = Date.now()
  return db.savedItems.add({
    ...item,
    isPinned: false,
    annotation: '',
    createdAt: now,
    updatedAt: now,
  })
}

export async function deleteItem(id: number): Promise<void> {
  await db.savedItems.delete(id)
}

export async function togglePin(id: number): Promise<void> {
  const item = await db.savedItems.get(id)
  if (item) {
    await db.savedItems.update(id, { isPinned: !item.isPinned })
  }
}

export async function updateAnnotation(
  id: number,
  annotation: string
): Promise<void> {
  await db.savedItems.update(id, {
    annotation,
    updatedAt: Date.now(),
  })
}

export async function updateSentences(
  id: number,
  sentences: string[]
): Promise<void> {
  await db.savedItems.update(id, {
    sentences,
    updatedAt: Date.now(),
  })
}

export async function updateTitle(
  id: number,
  title: string
): Promise<void> {
  await db.savedItems.update(id, {
    title,
    updatedAt: Date.now(),
  })
}

export async function getItemById(id: number): Promise<SavedItem | undefined> {
  return db.savedItems.get(id)
}
