import type { Island } from '../types'

const COLORS: Record<string, string> = {
  resort: '#e98a6b',
  hotel: '#ec9a80',
  bar: '#d9b26f',
  restaurant: '#c98a5a',
  trail: '#38b6a6',
  'dive-site': '#0e7c7b',
}
const LABELS: Record<string, string> = {
  resort: '度假村',
  hotel: '酒店',
  bar: '酒吧',
  restaurant: '餐厅',
  trail: '步道',
  'dive-site': '潜点',
}

// 轻量岛屿小地图：把设施按相对经纬度投影到一块画布上打点。
// MVP 不接真实地图瓦片，用风格化底图表达"岛上位置感"。
export default function MiniMap({ island }: { island: Island }) {
  const pts = island.facilities
  if (!pts.length) return null

  const lats = pts.map((p) => p.lat)
  const lngs = pts.map((p) => p.lng)
  const minLat = Math.min(...lats)
  const maxLat = Math.max(...lats)
  const minLng = Math.min(...lngs)
  const maxLng = Math.max(...lngs)
  const padLat = (maxLat - minLat) * 0.4 || 0.02
  const padLng = (maxLng - minLng) * 0.4 || 0.02

  const project = (lat: number, lng: number) => {
    const x = ((lng - (minLng - padLng)) / (maxLng + padLng - (minLng - padLng))) * 100
    const y = (1 - (lat - (minLat - padLat)) / (maxLat + padLat - (minLat - padLat))) * 100
    return { x, y }
  }

  return (
    <div className="minimap glass">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="minimap-svg">
        {/* 风格化岛屿轮廓 */}
        <defs>
          <radialGradient id="sea" cx="50%" cy="50%" r="75%">
            <stop offset="0%" stopColor="#cdeae4" />
            <stop offset="100%" stopColor="#a9d8cf" />
          </radialGradient>
        </defs>
        <rect width="100" height="100" fill="url(#sea)" />
        <ellipse cx="50" cy="52" rx="38" ry="30" fill="#f3ecdf" opacity="0.9" />
        {pts.map((p) => {
          const { x, y } = project(p.lat, p.lng)
          return (
            <g key={p.id}>
              <circle cx={x} cy={y} r="2.6" fill={COLORS[p.type]} stroke="#fff" strokeWidth="0.8" />
            </g>
          )
        })}
      </svg>
      <div className="minimap-legend">
        {Array.from(new Set(pts.map((p) => p.type))).map((k) => (
          <span key={k} className="legend-item">
            <span className="legend-dot" style={{ background: COLORS[k] }} />
            {LABELS[k]}
          </span>
        ))}
      </div>
    </div>
  )
}
