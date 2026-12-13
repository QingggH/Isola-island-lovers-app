import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Globe from 'react-globe.gl'
import { feature } from 'topojson-client'
import { AnimatePresence } from 'framer-motion'
import { ISLANDS } from '../data/islands'
import { useStore } from '../store'
import { isInSeason, isWebGLAvailable } from '../utils'
import type { Island } from '../types'
import SeasonBar from './SeasonBar'
import FilterBar from './FilterBar'
import IslandPeek from './IslandPeek'

export default function GlobeView() {
  const globeRef = useRef<any>(null)
  const wrapRef = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState({ w: window.innerWidth, h: window.innerHeight })
  const [peek, setPeek] = useState<Island | null>(null)
  const [webglOk] = useState(() => isWebGLAvailable())
  // 初始给一张纯青色贴图，避免海岸线贴图绘制完成前出现黑球
  const [globeTexture, setGlobeTexture] = useState<string | null>(() => {
    const c = document.createElement('canvas')
    c.width = c.height = 2
    const ctx = c.getContext('2d')
    if (ctx) {
      ctx.fillStyle = '#d7ebe6'
      ctx.fillRect(0, 0, 2, 2)
    }
    return c.toDataURL()
  })

  const selectedMonth = useStore((s) => s.selectedMonth)
  const activeTag = useStore((s) => s.activeTag)
  const flyTo = useStore((s) => s.flyTo)
  const setFlyTo = useStore((s) => s.setFlyTo)
  const goDetail = useStore((s) => s.goDetail)
  const visited = useStore((s) => s.visited)

  // 筛选后的岛
  const visible = useMemo(() => {
    return ISLANDS.filter((i) => (activeTag ? i.tags.includes(activeTag) : true))
  }, [activeTag])

  // 自适应尺寸
  useEffect(() => {
    const onResize = () => setSize({ w: window.innerWidth, h: window.innerHeight })
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  // 把真实海岸线「画」成贴图。去过的海岛会勾勒出真实轮廓并点亮（足迹效果）。
  const drawTexture = useCallback((features: any[], visitedIds: string[]) => {
    const W = 4096
    const H = 2048
    const c = document.createElement('canvas')
    c.width = W
    c.height = H
    const ctx = c.getContext('2d')
    if (!ctx) return
    const toXY = (lng: number, lat: number): [number, number] => [
      ((lng + 180) / 360) * W,
      ((90 - lat) / 180) * H,
    ]
    // 收集所有陆地多边形（[outerRing, ...holes]），用于后面按岛屿点亮
    const allPolys: number[][][][] = []
    for (const f of features) {
      const g = f.geometry
      if (!g) continue
      if (g.type === 'Polygon') allPolys.push(g.coordinates)
      else if (g.type === 'MultiPolygon') for (const poly of g.coordinates) allPolys.push(poly)
    }

    // 海洋底色
    ctx.fillStyle = '#d7ebe6'
    ctx.fillRect(0, 0, W, H)

    const tracePoly = (rings: number[][][]) => {
      ctx.beginPath()
      for (const ring of rings) {
        ring.forEach(([lng, lat], i) => {
          const [x, y] = toXY(lng, lat)
          if (i === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        })
        ctx.closePath()
      }
    }
    // 陆地（灰色）
    ctx.fillStyle = '#b3b9b2'
    ctx.strokeStyle = '#9aa39c'
    ctx.lineWidth = 1
    for (const poly of allPolys) {
      tracePoly(poly)
      ctx.fill()
      ctx.stroke()
    }

    // 点对多边形检测（射线法），找到坐标所在的岛屿轮廓
    const pointInRing = (lng: number, lat: number, ring: number[][]) => {
      let inside = false
      for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
        const xi = ring[i][0], yi = ring[i][1]
        const xj = ring[j][0], yj = ring[j][1]
        if (yi > lat !== yj > lat && lng < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) {
          inside = !inside
        }
      }
      return inside
    }

    // 足迹点亮：去过的海岛 → 勾勒真实轮廓 + 金色辉光（高级质感，分层发光）
    const GOLD = '233, 184, 82'
    for (const isl of ISLANDS) {
      if (!visitedIds.includes(isl.id)) continue
      const poly = allPolys.find((p) => pointInRing(isl.lng, isl.lat, p[0]))
      const [x, y] = toXY(isl.lng, isl.lat)
      if (poly) {
        // 1) 外发光
        ctx.save()
        ctx.shadowColor = `rgba(${GOLD}, 0.9)`
        ctx.shadowBlur = 55
        ctx.fillStyle = `rgba(${GOLD}, 0.5)`
        tracePoly(poly)
        ctx.fill()
        ctx.restore()
        // 2) 暖金渐变填充（半透明，保留地形质感）
        ctx.save()
        tracePoly(poly)
        ctx.clip()
        const grad = ctx.createRadialGradient(x, y, 0, x, y, 240)
        grad.addColorStop(0, 'rgba(255, 226, 150, 0.92)')
        grad.addColorStop(1, 'rgba(233, 184, 82, 0.7)')
        ctx.fillStyle = grad
        ctx.fillRect(0, 0, W, H)
        ctx.restore()
        // 3) 明亮描边
        ctx.save()
        ctx.lineWidth = 2.5
        ctx.strokeStyle = 'rgba(255, 232, 170, 0.95)'
        tracePoly(poly)
        ctx.stroke()
        ctx.restore()
      } else {
        // 极小岛屿（轮廓数据缺失）→ 退回柔和金色光晕
        const r = 40
        const g2 = ctx.createRadialGradient(x, y, 0, x, y, r)
        g2.addColorStop(0, `rgba(${GOLD}, 0.95)`)
        g2.addColorStop(0.5, `rgba(${GOLD}, 0.55)`)
        g2.addColorStop(1, `rgba(${GOLD}, 0)`)
        ctx.fillStyle = g2
        ctx.beginPath()
        ctx.arc(x, y, r, 0, Math.PI * 2)
        ctx.fill()
      }
    }
    setGlobeTexture(c.toDataURL())
  }, [])

  // 缓存海岸线 features，去过列表变化时只重绘（不重新拉取）
  const featuresRef = useRef<any[]>([])
  const visitedRef = useRef(visited)
  visitedRef.current = visited

  useEffect(() => {
    fetch('https://unpkg.com/world-atlas@2.0.2/land-50m.json')
      .then((r) => r.json())
      .then((topo) => {
        const fc = feature(topo, topo.objects.land) as any
        featuresRef.current = fc.features ?? []
        drawTexture(featuresRef.current, visitedRef.current)
      })
      .catch(() => setGlobeTexture(null))
  }, [drawTexture])

  // 去过列表变化 → 重绘贴图（features 已加载时）
  useEffect(() => {
    if (featuresRef.current.length) drawTexture(featuresRef.current, visited)
  }, [visited, drawTexture])

  // 初始视角 + 缓慢自转 + 淡色海洋
  useEffect(() => {
    const g = globeRef.current
    if (!g) return
    g.controls().autoRotate = false // 不自动旋转，由用户拖动
    g.controls().enableDamping = true
    g.controls().dampingFactor = 0.12
    g.pointOfView({ lat: 10, lng: 110, altitude: 2.4 }, 0)
    // 限制高分屏渲染像素比：retina 上可省下一半以上的 GPU 开销
    const r = g.renderer?.()
    if (r?.setPixelRatio) r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
  }, [])

  // 飞向某个岛（Surprise me / 外部触发）
  useEffect(() => {
    if (!flyTo) return
    const island = ISLANDS.find((i) => i.id === flyTo)
    const g = globeRef.current
    if (!island || !g) return
    g.controls().autoRotate = false
    g.pointOfView({ lat: island.lat, lng: island.lng, altitude: 1.3 }, 1600)
    const t = setTimeout(() => {
      setPeek(island)
      setFlyTo(null)
    }, 1700)
    return () => clearTimeout(t)
  }, [flyTo, setFlyTo])

  const flyToIsland = useCallback(
    (island: Island) => {
      const g = globeRef.current
      if (g) {
        g.controls().autoRotate = false
        g.pointOfView({ lat: island.lat, lng: island.lng, altitude: 1.3 }, 1200)
      }
      setTimeout(() => setPeek(island), 1100)
    },
    [],
  )

  // 构建一个引线+液态玻璃名牌的 DOM 标记
  const buildMarker = useCallback(
    (d: object) => {
      const island = d as Island
      const isVisited = visited.includes(island.id)
      const inSeason = isInSeason(island, selectedMonth)
      const state = isVisited ? 'visited' : inSeason ? 'in-season' : 'idle'

      const el = document.createElement('div')
      el.className = `isl-marker ${state}`
      el.innerHTML = `
        <span class="isl-dot"></span>
        <span class="isl-stem"></span>
        <span class="isl-pill">
          ${isVisited ? '<span class="isl-check">✓</span>' : ''}
          <span class="isl-name">${island.name}</span>
        </span>`
      el.addEventListener('click', (e) => {
        e.stopPropagation()
        flyToIsland(island)
      })
      return el
    },
    [visited, selectedMonth, flyToIsland],
  )

  // 标记数据：visited / month / 筛选变化时重建（让名牌颜色刷新）
  const visitedKey = visited.join(',')
  const markerData = useMemo(
    () => [...visible],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [visible, selectedMonth, visitedKey],
  )

  // WebGL 不可用时的友好降级（而非崩溃）
  if (!webglOk) {
    return (
      <div className="webgl-fallback">
        <div className="webgl-card glass">
          <h2>地球需要 WebGL</h2>
          <p>
            你的浏览器当前无法创建 3D（WebGL）画面，多半是<strong>硬件加速被关闭</strong>了。
          </p>
          <ol>
            <li>在地址栏打开 <code>chrome://settings/system</code></li>
            <li>开启「在可用时使用硬件加速」并点「重新启动」</li>
            <li>或直接用 <strong>Safari</strong> 打开本页面</li>
          </ol>
          <button className="btn-primary" onClick={() => window.location.reload()}>
            重新加载
          </button>
        </div>
      </div>
    )
  }

  return (
    <>
      {/* L1 地球层：isolate 封进独立层叠上下文，名牌不会溢出到 UI 之上 */}
      <div
        ref={wrapRef}
        style={{ position: 'fixed', inset: 0, zIndex: 1, isolation: 'isolate' }}
      >
        <Globe
          ref={globeRef}
          width={size.w}
          height={size.h}
          backgroundColor="rgba(0,0,0,0)"
          // 一张「画好」的海岸线贴图：含真实灰色海岛/大陆形状，地球仅是贴图球体（极轻）
          globeImageUrl={globeTexture ?? undefined}
          showGlobe
          showAtmosphere
          atmosphereColor="#bfe3dd"
          atmosphereAltitude={0.16}
          // 海岛标记：引线 + 液态玻璃名牌（HTML 元素，能看到岛屿形状）
          htmlElementsData={markerData}
          htmlLat={(d: object) => (d as Island).lat}
          htmlLng={(d: object) => (d as Island).lng}
          htmlElement={buildMarker}
          htmlElementVisibilityModifier={(el: HTMLElement, isVisible: boolean) => {
            // 隐藏地球背面的名牌
            el.style.opacity = isVisible ? '1' : '0'
            el.style.pointerEvents = isVisible ? 'auto' : 'none'
          }}
        />
      </div>

      {/* L2 UI 层 */}
      <div className="ui-layer">
        <div className="brand glass">
          <span className="brand-mark">✦</span>
          <span className="brand-name">Islander</span>
          <span className="brand-sub">转动地球，去逛岛</span>
        </div>
        <SeasonBar />
        <FilterBar visibleCount={visible.length} />
      </div>

      {/* L3 浮层：点击/Surprise 后的岛卡片 */}
      <AnimatePresence>
        {peek && (
          <IslandPeek
            island={peek}
            onClose={() => setPeek(null)}
            onEnter={() => goDetail(peek.id)}
          />
        )}
      </AnimatePresence>
    </>
  )
}
