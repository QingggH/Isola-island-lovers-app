import { motion } from 'framer-motion'
import { useStore } from '../store'
import { ISLANDS } from '../data/islands'

const ALL_TAGS = Array.from(new Set(ISLANDS.flatMap((i) => i.tags)))

export default function FilterBar({ visibleCount }: { visibleCount: number }) {
  const activeTag = useStore((s) => s.activeTag)
  const setTag = useStore((s) => s.setTag)
  const setFlyTo = useStore((s) => s.setFlyTo)
  const compareIds = useStore((s) => s.compareIds)
  const goCompare = useStore((s) => s.goCompare)
  const visitedCount = useStore((s) => s.visited.length)

  // Surprise me：在当前筛选结果里随机抛一个岛
  const surprise = () => {
    const pool = ISLANDS.filter((i) => (activeTag ? i.tags.includes(activeTag) : true))
    if (!pool.length) return
    // 用时间无关的方式取随机：借助 performance + 长度
    const idx = Math.floor((performance.now() % 1000) / 1000 * pool.length) % pool.length
    setFlyTo(pool[idx].id)
  }

  return (
    <motion.div
      className="filter-bar glass"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 0.61, 0.36, 1], delay: 0.3 }}
    >
      <div className="tags-row">
        <button
          className={`tag-chip ${!activeTag ? 'active' : ''}`}
          onClick={() => setTag(null)}
        >
          全部
        </button>
        {ALL_TAGS.map((t) => (
          <button
            key={t}
            className={`tag-chip ${activeTag === t ? 'active' : ''}`}
            onClick={() => setTag(activeTag === t ? null : t)}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="actions-row">
        <span className="count-hint">
          {visibleCount} 座岛在地球上
          {visitedCount > 0 && ` · 已点亮 ${visitedCount}`}
        </span>
        <div className="actions">
          {compareIds.length > 0 && (
            <button className="btn-ghost" onClick={goCompare}>
              对比 · {compareIds.length}
            </button>
          )}
          <button className="btn-surprise" onClick={surprise}>
            ✦ Surprise me
          </button>
        </div>
      </div>
    </motion.div>
  )
}
