import type { Island } from './types'

export const MONTH_NAMES = [
  '1月', '2月', '3月', '4月', '5月', '6月',
  '7月', '8月', '9月', '10月', '11月', '12月',
]

export const PRICE_LABEL: Record<number, string> = {
  1: '¥ 经济',
  2: '¥¥ 适中',
  3: '¥¥¥ 中高',
  4: '¥¥¥¥ 奢华',
}

// 季节热力：岛在选中月份是否当季
export function isInSeason(island: Island, month: number): boolean {
  return island.bestSeason.includes(month)
}

// 地球岛点颜色：当季=暖色，非当季=冷色（海洋色）
export function pointColor(island: Island, month: number): string {
  return isInSeason(island, month)
    ? '#e98a6b' // 日落暖色
    : '#38b6a6' // 海洋冷色
}

export function flightLabel(h?: number): string {
  if (!h) return '—'
  return `约 ${h} 小时直飞`
}

// 检测浏览器是否支持 WebGL（地球依赖它）
export function isWebGLAvailable(): boolean {
  try {
    const canvas = document.createElement('canvas')
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    )
  } catch {
    return false
  }
}
