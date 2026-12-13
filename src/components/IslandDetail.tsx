import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ISLANDS } from '../data/islands'
import { useStore } from '../store'
import { isInSeason, PRICE_LABEL, flightLabel, MONTH_NAMES } from '../utils'
import { fetchIslandPlaces, placesEnabled } from '../services/places'
import type { Facility } from '../types'
import MiniMap from './MiniMap'

type Tab = 'intro' | 'activities' | 'facilities'

const FACILITY_LABEL: Record<string, string> = {
  resort: '度假村',
  hotel: '酒店',
  bar: '酒吧',
  restaurant: '餐厅',
  trail: '步道',
  'dive-site': '潜点',
}
// 设施分组展示顺序
const FACILITY_GROUPS: { key: string; title: string }[] = [
  { key: 'resort', title: '热门度假村' },
  { key: 'hotel', title: '酒店' },
  { key: 'restaurant', title: '餐厅' },
  { key: 'bar', title: '酒吧' },
  { key: 'trail', title: '步道' },
  { key: 'dive-site', title: '潜点' },
]
const ACTIVITY_LABEL: Record<string, string> = {
  tour: 'Tour',
  'island-hopping': '跳岛',
  experience: '体验',
}

export default function IslandDetail({ islandId }: { islandId: string }) {
  const island = ISLANDS.find((i) => i.id === islandId)!
  const [tab, setTab] = useState<Tab>('intro')
  const goGlobe = useStore((s) => s.goGlobe)
  const selectedMonth = useStore((s) => s.selectedMonth)
  const compareIds = useStore((s) => s.compareIds)
  const toggleCompare = useStore((s) => s.toggleCompare)
  const goCompare = useStore((s) => s.goCompare)
  const visited = useStore((s) => s.visited)
  const toggleVisited = useStore((s) => s.toggleVisited)
  const inCompare = compareIds.includes(island.id)
  const isVisited = visited.includes(island.id)
  const inSeason = isInSeason(island, selectedMonth)

  // 真实 POI（配置了 Foursquare key 时）：替换生成的度假村/餐厅/酒吧，其余保留
  const [livePlaces, setLivePlaces] = useState<Facility[]>([])
  useEffect(() => {
    setLivePlaces([])
    if (!placesEnabled()) return
    let active = true
    fetchIslandPlaces(island.lat, island.lng).then((p) => active && setLivePlaces(p))
    return () => {
      active = false
    }
  }, [island.id, island.lat, island.lng])

  const liveTypes = new Set(livePlaces.map((p) => p.type))
  const facilities = livePlaces.length
    ? [...island.facilities.filter((f) => !liveTypes.has(f.type)), ...livePlaces]
    : island.facilities

  return (
    <motion.div
      className="detail"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero */}
      <div className="detail-hero" style={{ backgroundImage: `url(${island.heroImage})` }}>
        <div className="detail-hero-shade" />
        <button className="back-btn glass" onClick={goGlobe}>← 回到地球</button>
        <motion.div
          className="detail-hero-text"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 0.61, 0.36, 1], delay: 0.1 }}
        >
          <div className="detail-local">{island.nameLocal} · {island.country}</div>
          <h1 className="detail-name">{island.name}</h1>
          <p className="detail-pitch">{island.shortPitch}</p>
          <div className="detail-meta">
            <span>{PRICE_LABEL[island.priceLevel]}</span>
            <span className="dot">·</span>
            <span>{flightLabel(island.flightHintHours)}</span>
            {inSeason && (
              <span className="season-flag light">{MONTH_NAMES[selectedMonth - 1]}正当季</span>
            )}
            {isVisited && <span className="season-flag light">✓ 已去过</span>}
          </div>
        </motion.div>
      </div>

      {/* 内容区 */}
      <div className="detail-body">
        <div className="detail-tabs glass">
          {(['intro', 'activities', 'facilities'] as Tab[]).map((t) => (
            <button
              key={t}
              className={`detail-tab ${tab === t ? 'active' : ''}`}
              onClick={() => setTab(t)}
            >
              {t === 'intro' ? '介绍' : t === 'activities' ? '玩法' : '设施'}
            </button>
          ))}
        </div>

        <motion.div
          key={tab}
          className="tab-panel"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 0.61, 0.36, 1] }}
        >
          {tab === 'intro' && (
            <div className="panel-intro">
              <p className="intro-desc">{island.description}</p>
              <div className="intro-season">
                <span className="intro-season-label">最佳季节</span>
                <div className="season-dots">
                  {MONTH_NAMES.map((m, i) => (
                    <span
                      key={m}
                      className={`season-dot ${island.bestSeason.includes(i + 1) ? 'on' : ''}`}
                    >
                      {i + 1}
                    </span>
                  ))}
                </div>
              </div>
              {island.socialEmbeds && island.socialEmbeds.length > 0 ? (
                <div className="social-embeds">{/* oEmbed 占位 */}</div>
              ) : (
                <div className="social-placeholder glass">
                  社交内容（Instagram / 小红书）将通过官方嵌入接入，敬请期待。
                </div>
              )}
            </div>
          )}

          {tab === 'activities' && (
            <div className="panel-list">
              {island.activities.map((a) => (
                <div key={a.id} className="list-card glass">
                  {a.image && (
                    <div
                      className="card-img"
                      style={{ backgroundImage: `url(${a.image})` }}
                    >
                      <span className="card-type">{ACTIVITY_LABEL[a.type]}</span>
                    </div>
                  )}
                  <div className="card-body">
                    {!a.image && <span className="card-type">{ACTIVITY_LABEL[a.type]}</span>}
                    <h3 className="card-title">{a.title}</h3>
                    <p className="card-desc">{a.desc}</p>
                    <span className="card-dur">⏱ {a.durationHint}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'facilities' && (
            <div className="panel-facilities">
              <MiniMap island={{ ...island, facilities }} />
              {FACILITY_GROUPS.map((group) => {
                const items = facilities.filter((f) => f.type === group.key)
                if (!items.length) return null
                return (
                  <div key={group.key} className="facility-group">
                    <h3 className="facility-group-title">{group.title}</h3>
                    <div className="facility-list">
                      {items.map((f) => (
                        <div key={f.id} className="facility-row">
                          <span className={`fac-dot ${f.type}`} />
                          <span className="fac-name">{f.name}</span>
                          <span className="fac-type">{FACILITY_LABEL[f.type]}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </motion.div>
      </div>

      {/* 底部悬浮操作 */}
      <div className="detail-footer glass">
        <button
          className={`btn-visit ${isVisited ? 'on' : ''}`}
          onClick={() => toggleVisited(island.id)}
        >
          {isVisited ? '✓ 已点亮' : '☆ 点亮（去过）'}
        </button>
        <button
          className={`btn-outline ${inCompare ? 'on' : ''}`}
          onClick={() => toggleCompare(island.id)}
        >
          {inCompare ? '已加入对比 ✓' : '加入对比'}
        </button>
        {compareIds.length > 0 && (
          <button className="btn-primary" onClick={goCompare}>
            查看对比 · {compareIds.length}
          </button>
        )}
      </div>
    </motion.div>
  )
}
