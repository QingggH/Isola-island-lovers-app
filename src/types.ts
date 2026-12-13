// Islander —— 核心数据类型

export type ActivityType = 'tour' | 'island-hopping' | 'experience'
export type FacilityType =
  | 'resort'
  | 'hotel'
  | 'bar'
  | 'restaurant'
  | 'trail'
  | 'dive-site'

export interface Activity {
  id: string
  title: string
  type: ActivityType
  desc: string
  durationHint: string
  image?: string // 对应地点/玩法的图片
}

export interface Facility {
  id: string
  name: string
  type: FacilityType
  lat: number
  lng: number
}

export interface Island {
  id: string
  name: string
  nameLocal: string // 当地语言名
  country: string
  lat: number
  lng: number
  heroImage: string
  shortPitch: string // 一句话推荐理由
  description: string // 编辑向长介绍
  bestSeason: number[] // 月份 1-12，季节热力图用
  tags: string[]
  flightHintHours?: number // 从主要枢纽的大致飞行时长
  priceLevel: 1 | 2 | 3 | 4 // 价格区间
  activities: Activity[]
  facilities: Facility[]
  socialEmbeds?: string[]
}
