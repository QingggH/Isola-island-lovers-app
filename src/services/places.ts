import type { Facility, FacilityType } from '../types'

// ───────── 真实 POI 数据层（Foursquare Places API）─────────
// 配置方式：在项目根目录建 .env.local，写入
//   VITE_FSQ_KEY=你的_Foursquare_API_Key
// 未配置时 fetchPlaces 返回空数组，应用自动回退到本地生成的推荐数据。
//
// ⚠️ 注意：浏览器直连 Foursquare/Google Places 可能受 CORS 限制，
//   生产环境通常需要一个轻量后端/Serverless 代理转发请求并隐藏 key。
//   本模块已封装好调用逻辑，接入代理时只需改 ENDPOINT 即可。

const FSQ_KEY = import.meta.env.VITE_FSQ_KEY as string | undefined
const ENDPOINT = 'https://api.foursquare.com/v3/places/search'

// Foursquare 分类 id：度假村/酒店、餐厅、酒吧
const FSQ_CATEGORIES: Partial<Record<FacilityType, string>> = {
  resort: '19014',
  hotel: '19014',
  restaurant: '13065',
  bar: '13003',
}

export const placesEnabled = (): boolean => Boolean(FSQ_KEY)

// 按坐标 + 类型拉取热门 POI；失败或未配置 key 时返回空数组（触发回退）
export async function fetchPlaces(
  lat: number,
  lng: number,
  type: FacilityType,
  limit = 4,
): Promise<Facility[]> {
  const category = FSQ_CATEGORIES[type]
  if (!FSQ_KEY || !category) return []
  try {
    const params = new URLSearchParams({
      ll: `${lat},${lng}`,
      categories: category,
      radius: '25000',
      limit: String(limit),
      sort: 'POPULARITY',
    })
    const res = await fetch(`${ENDPOINT}?${params}`, {
      headers: { Authorization: FSQ_KEY, accept: 'application/json' },
    })
    if (!res.ok) return []
    const data = await res.json()
    return (data.results ?? []).map((p: any, i: number) => ({
      id: `fsq-${type}-${p.fsq_id ?? i}`,
      name: p.name as string,
      type,
      lat: p.geocodes?.main?.latitude ?? lat,
      lng: p.geocodes?.main?.longitude ?? lng,
    }))
  } catch {
    return []
  }
}

// 一次拉取一座岛的度假村/餐厅/酒吧
export async function fetchIslandPlaces(
  lat: number,
  lng: number,
): Promise<Facility[]> {
  if (!placesEnabled()) return []
  const types: FacilityType[] = ['resort', 'restaurant', 'bar']
  const results = await Promise.all(types.map((t) => fetchPlaces(lat, lng, t)))
  return results.flat()
}
