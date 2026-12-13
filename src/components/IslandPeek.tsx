import { motion } from 'framer-motion'
import type { Island } from '../types'
import { useStore } from '../store'
import { isInSeason, PRICE_LABEL, flightLabel, MONTH_NAMES } from '../utils'

// 点击岛点 / Surprise me 后浮现的预览卡片
export default function IslandPeek({
  island,
  onClose,
  onEnter,
}: {
  island: Island
  onClose: () => void
  onEnter: () => void
}) {
  const selectedMonth = useStore((s) => s.selectedMonth)
  const compareIds = useStore((s) => s.compareIds)
  const toggleCompare = useStore((s) => s.toggleCompare)
  const visited = useStore((s) => s.visited)
  const toggleVisited = useStore((s) => s.toggleVisited)
  const inCompare = compareIds.includes(island.id)
  const isVisited = visited.includes(island.id)
  const inSeason = isInSeason(island, selectedMonth)

  return (
    <motion.div
      className="peek-wrap"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      onClick={onClose}
    >
      <motion.div
        className="peek-card glass"
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 40, scale: 0.96 }}
        transition={{ duration: 0.5, ease: [0.22, 0.61, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="peek-hero"
          style={{ backgroundImage: `url(${island.heroImage})` }}
        >
          {inSeason && (
            <span className="peek-season">
              {MONTH_NAMES[selectedMonth - 1]}正当季
            </span>
          )}
          {isVisited && <span className="peek-visited">✓ 已去过</span>}
        </div>
        <div className="peek-body">
          <div className="peek-local">{island.nameLocal} · {island.country}</div>
          <h2 className="peek-name">{island.name}</h2>
          <p className="peek-pitch">{island.shortPitch}</p>

          <div className="peek-meta">
            <span>{PRICE_LABEL[island.priceLevel]}</span>
            <span className="dot">·</span>
            <span>{flightLabel(island.flightHintHours)}</span>
          </div>

          <div className="peek-tags">
            {island.tags.slice(0, 4).map((t) => (
              <span key={t} className="mini-tag">{t}</span>
            ))}
          </div>

          <div className="peek-actions">
            <button className="btn-primary" onClick={onEnter}>
              进入海岛
            </button>
            <button
              className={`btn-outline ${inCompare ? 'on' : ''}`}
              onClick={() => toggleCompare(island.id)}
            >
              {inCompare ? '已加入对比 ✓' : '加入对比'}
            </button>
          </div>
          <button
            className={`btn-visit ${isVisited ? 'on' : ''}`}
            onClick={() => toggleVisited(island.id)}
          >
            {isVisited ? '✓ 已点亮 · 去过这里' : '☆ 标记为去过（点亮）'}
          </button>
        </div>
      </motion.div>
    </motion.div>
  )
}
