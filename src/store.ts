import { create } from 'zustand'

export type Route =
  | { name: 'globe' }
  | { name: 'detail'; islandId: string }
  | { name: 'compare' }

interface AppState {
  route: Route
  // 季节热力：当前选中的月份 (1-12)
  selectedMonth: number
  // 标签筛选
  activeTag: string | null
  // 对比选中的岛 id（最多 3 个）
  compareIds: string[]
  // 地球需要飞向的岛（Surprise me / 点击）
  flyTo: string | null
  // 去过的海岛 id（持久化到 localStorage）
  visited: string[]

  goGlobe: () => void
  goDetail: (islandId: string) => void
  goCompare: () => void
  setMonth: (m: number) => void
  setTag: (t: string | null) => void
  toggleCompare: (id: string) => void
  clearCompare: () => void
  setFlyTo: (id: string | null) => void
  toggleVisited: (id: string) => void
}

const VISITED_KEY = 'islander.visited'
const loadVisited = (): string[] => {
  try {
    return JSON.parse(localStorage.getItem(VISITED_KEY) || '[]')
  } catch {
    return []
  }
}

export const useStore = create<AppState>((set) => ({
  route: { name: 'globe' },
  selectedMonth: 6, // 默认 6 月，避免依赖 Date（也可后续接系统月份）
  activeTag: null,
  compareIds: [],
  flyTo: null,
  visited: loadVisited(),

  goGlobe: () => set({ route: { name: 'globe' } }),
  goDetail: (islandId) => set({ route: { name: 'detail', islandId } }),
  goCompare: () => set({ route: { name: 'compare' } }),
  setMonth: (m) => set({ selectedMonth: m }),
  setTag: (t) => set({ activeTag: t }),
  toggleCompare: (id) =>
    set((s) => {
      if (s.compareIds.includes(id)) {
        return { compareIds: s.compareIds.filter((x) => x !== id) }
      }
      if (s.compareIds.length >= 3) return s // 最多 3 个
      return { compareIds: [...s.compareIds, id] }
    }),
  clearCompare: () => set({ compareIds: [] }),
  setFlyTo: (id) => set({ flyTo: id }),
  toggleVisited: (id) =>
    set((s) => {
      const visited = s.visited.includes(id)
        ? s.visited.filter((x) => x !== id)
        : [...s.visited, id]
      try {
        localStorage.setItem(VISITED_KEY, JSON.stringify(visited))
      } catch {
        // 忽略隐私模式下的写入失败
      }
      return { visited }
    }),
}))
