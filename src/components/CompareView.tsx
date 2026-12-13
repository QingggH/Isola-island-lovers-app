import { motion } from 'framer-motion'
import { ISLANDS } from '../data/islands'
import { useStore } from '../store'
import { PRICE_LABEL, flightLabel, MONTH_NAMES, isInSeason } from '../utils'

export default function CompareView() {
  const compareIds = useStore((s) => s.compareIds)
  const goGlobe = useStore((s) => s.goGlobe)
  const goDetail = useStore((s) => s.goDetail)
  const toggleCompare = useStore((s) => s.toggleCompare)
  const clearCompare = useStore((s) => s.clearCompare)
  const selectedMonth = useStore((s) => s.selectedMonth)

  const islands = compareIds
    .map((id) => ISLANDS.find((i) => i.id === id))
    .filter(Boolean) as typeof ISLANDS

  return (
    <motion.div
      className="compare"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 0.61, 0.36, 1] }}
    >
      <div className="compare-head">
        <button className="back-btn glass" onClick={goGlobe}>← 回到地球</button>
        <h1 className="compare-title">海岛对比</h1>
        {islands.length > 0 && (
          <button className="btn-ghost" onClick={clearCompare}>清空</button>
        )}
      </div>

      {islands.length === 0 ? (
        <div className="compare-empty glass">
          还没有选择海岛。回到地球，点开任意岛屿「加入对比」吧。
        </div>
      ) : (
        <div className="compare-grid" style={{ gridTemplateColumns: `140px repeat(${islands.length}, 1fr)` }}>
          {/* 表头：每个岛 */}
          <div className="cg-corner" />
          {islands.map((i) => (
            <div key={i.id} className="cg-island">
              <div
                className="cg-hero"
                style={{ backgroundImage: `url(${i.heroImage})` }}
                onClick={() => goDetail(i.id)}
              />
              <div className="cg-name">{i.name}</div>
              <div className="cg-local">{i.country}</div>
              <button className="cg-remove" onClick={() => toggleCompare(i.id)}>移除</button>
            </div>
          ))}

          <Row label="一句话推荐" islands={islands} render={(i) => i.shortPitch} />
          <Row label="价格区间" islands={islands} render={(i) => PRICE_LABEL[i.priceLevel]} />
          <Row label="飞行时长" islands={islands} render={(i) => flightLabel(i.flightHintHours)} />
          <Row
            label="最佳季节"
            islands={islands}
            render={(i) => i.bestSeason.map((m) => MONTH_NAMES[m - 1]).join('、')}
          />
          <Row
            label={`${MONTH_NAMES[selectedMonth - 1]}是否当季`}
            islands={islands}
            render={(i) => (isInSeason(i, selectedMonth) ? '✓ 当季' : '— 非当季')}
          />
          <Row
            label="适合人群"
            islands={islands}
            render={(i) => (
              <div className="cg-tags">
                {i.tags.map((t) => (
                  <span key={t} className="mini-tag">{t}</span>
                ))}
              </div>
            )}
          />
        </div>
      )}
    </motion.div>
  )
}

function Row({
  label,
  islands,
  render,
}: {
  label: string
  islands: typeof ISLANDS
  render: (i: (typeof ISLANDS)[number]) => React.ReactNode
}) {
  return (
    <>
      <div className="cg-label">{label}</div>
      {islands.map((i) => (
        <div key={i.id} className="cg-cell">{render(i)}</div>
      ))}
    </>
  )
}
