import type { Activity, Facility, Island } from '../types'

// 主题相关、稳定（lock 固定）的占位大图。未来可替换为编辑精选图。
const img = (kw: string, lock: number) =>
  `https://loremflickr.com/1200/800/${kw}/all?lock=${lock}`

// MVP: 58 个全球最热门海岛。坐标真实，内容编辑向。
const BASE_ISLANDS: Island[] = [
  // ---------------- 印度洋 ----------------
  {
    id: 'maldives', name: '马尔代夫', nameLocal: 'Maldives', country: '马尔代夫',
    lat: 3.2028, lng: 73.2207, heroImage: img('maldives,island', 11),
    shortPitch: '一岛一酒店的水上屋，蜜月的终极想象。',
    description:
      '由 1000 多个珊瑚岛组成的印度洋国度。透明到不真实的泻湖、踩着木栈道入海的水上别墅、夜晚浮现的荧光浮游生物——几乎每座度假岛都是独立的一座岛屿，私密感无可比拟。',
    bestSeason: [11, 12, 1, 2, 3, 4], tags: ['蜜月', '潜水', '奢华', '海岛度假'],
    flightHintHours: 9, priceLevel: 4,
    activities: [
      { id: 'm-a1', title: '泻湖浮潜与海龟同游', type: 'experience', desc: '在自家水屋下的珊瑚礁与海龟、魔鬼鱼相遇。', durationHint: '半天' },
      { id: 'm-a2', title: '日落海豚巡航', type: 'tour', desc: '黄昏出海，成群海豚跃出印度洋。', durationHint: '2 小时' },
    ],
    facilities: [
      { id: 'm-f1', name: 'Soneva Jani 水上别墅', type: 'hotel', lat: 5.49, lng: 73.18 },
      { id: 'm-f2', name: 'Subsix 海底酒吧', type: 'bar', lat: 5.5, lng: 73.19 },
      { id: 'm-f3', name: '泻湖潜点', type: 'dive-site', lat: 5.48, lng: 73.2 },
    ],
  },
  {
    id: 'seychelles', name: '塞舌尔', nameLocal: 'Seychelles', country: '塞舌尔',
    lat: -4.6796, lng: 55.4920, heroImage: img('seychelles,beach', 12),
    shortPitch: '花岗岩巨石与粉白沙滩，地球上最古老的海岛。',
    description:
      '由 115 座岛屿组成，标志性的巨型花岗岩散落在白沙滩上。马埃岛、普拉兰、拉迪格各有性格，象龟与海椰子是这里的独有名片。',
    bestSeason: [4, 5, 10, 11], tags: ['蜜月', '奢华', '摄影', '海岛度假'],
    flightHintHours: 12, priceLevel: 4,
    activities: [
      { id: 'se-a1', title: '拉迪格岛单车环岛', type: 'experience', desc: '骑行至德阿让海滩，巨石与沙滩的经典画面。', durationHint: '一天' },
      { id: 'se-a2', title: '跳岛浮潜', type: 'island-hopping', desc: '海洋公园多点浮潜，鹰鳐与珊瑚。', durationHint: '一天' },
    ],
    facilities: [
      { id: 'se-f1', name: 'Four Seasons Mahé', type: 'hotel', lat: -4.74, lng: 55.50 },
      { id: 'se-f2', name: 'Anse Source d’Argent 步道', type: 'trail', lat: -4.37, lng: 55.83 },
    ],
  },
  {
    id: 'mauritius', name: '毛里求斯', nameLocal: 'Mauritius', country: '毛里求斯',
    lat: -20.3484, lng: 57.5522, heroImage: img('mauritius,beach', 13),
    shortPitch: '火山、泻湖与七色土，印度洋上的多元天堂。',
    description:
      '马克·吐温笔下「天堂的原型」。环岛被珊瑚礁与泻湖环抱，内陆有瀑布、七色土与茶园，法式、印度与克里奥尔文化交融。',
    bestSeason: [5, 6, 7, 8, 9, 10], tags: ['蜜月', '奢华', '潜水', '美食'],
    flightHintHours: 12, priceLevel: 3,
    activities: [
      { id: 'mu-a1', title: '蓝湾海洋公园浮潜', type: 'experience', desc: '玻璃般清澈的泻湖与珊瑚花园。', durationHint: '半天' },
      { id: 'mu-a2', title: '七色土与瀑布之旅', type: 'tour', desc: '夏玛雷七色土、黑河峡谷。', durationHint: '一天' },
    ],
    facilities: [
      { id: 'mu-f1', name: 'Le Morne 海滩度假村', type: 'hotel', lat: -20.45, lng: 57.31 },
      { id: 'mu-f2', name: 'Le Morne Brabant 徒步', type: 'trail', lat: -20.45, lng: 57.32 },
    ],
  },
  {
    id: 'zanzibar', name: '桑给巴尔', nameLocal: 'Zanzibar', country: '坦桑尼亚',
    lat: -6.1659, lng: 39.2026, heroImage: img('zanzibar,beach', 14),
    shortPitch: '香料之岛，石头城与无垠白沙。',
    description:
      '东非外海的香料群岛，世界遗产石头城藏着阿拉伯与斯瓦希里的历史。东海岸白沙退潮时露出大片浅滩，传统三角帆船 Dhow 是经典剪影。',
    bestSeason: [6, 7, 8, 9, 10], tags: ['文化', '潜水', '预算友好', '海岛度假'],
    flightHintHours: 14, priceLevel: 2,
    activities: [
      { id: 'za-a1', title: '石头城香料之旅', type: 'tour', desc: '穿行世界遗产老城与香料种植园。', durationHint: '半天' },
      { id: 'za-a2', title: 'Dhow 帆船日落', type: 'experience', desc: '传统帆船出海看印度洋落日。', durationHint: '傍晚' },
    ],
    facilities: [
      { id: 'za-f1', name: 'Nungwi 海滩度假村', type: 'hotel', lat: -5.72, lng: 39.29 },
      { id: 'za-f2', name: 'Mnemba 环礁潜点', type: 'dive-site', lat: -5.82, lng: 39.38 },
    ],
  },

  // ---------------- 东南亚 ----------------
  {
    id: 'bali', name: '巴厘岛', nameLocal: 'Bali', country: '印度尼西亚',
    lat: -8.4095, lng: 115.1889, heroImage: img('bali,beach', 21),
    shortPitch: '梯田、神庙与冲浪——什么都有的灵性之岛。',
    description:
      '把热带海滩、火山梯田、印度教神庙和成熟的咖啡馆文化揉在一起。乌布的稻田与瑜伽、库塔的冲浪、海神庙的日落，节奏可快可慢。',
    bestSeason: [4, 5, 6, 7, 8, 9], tags: ['冲浪', '文化', '亲子', '预算友好', '美食'],
    flightHintHours: 5, priceLevel: 2,
    activities: [
      { id: 'b-a1', title: '乌布梯田徒步', type: 'experience', desc: '德格拉朗千层梯田，清晨光线最美。', durationHint: '半天' },
      { id: 'b-a2', title: '努沙佩尼达跳岛', type: 'island-hopping', desc: '打卡断崖与魔鬼鱼湾。', durationHint: '一天' },
    ],
    facilities: [
      { id: 'b-f1', name: 'COMO Uma Ubud', type: 'hotel', lat: -8.49, lng: 115.25 },
      { id: 'b-f2', name: 'Single Fin 悬崖酒吧', type: 'bar', lat: -8.84, lng: 115.09 },
      { id: 'b-f3', name: 'Campuhan Ridge 山脊步道', type: 'trail', lat: -8.5, lng: 115.25 },
    ],
  },
  {
    id: 'phuket', name: '普吉岛', nameLocal: 'ภูเก็ต', country: '泰国',
    lat: 7.8804, lng: 98.3923, heroImage: img('phuket,thailand', 22),
    shortPitch: '安达曼海门户，热闹与跳岛兼得。',
    description:
      '泰国最大的岛，巴东的夜生活与西海岸的海滩同样有名。以此为基地可跳岛去皮皮、攀牙湾、similan，性价比与便利度俱佳。',
    bestSeason: [11, 12, 1, 2, 3], tags: ['夜生活', '跳岛', '预算友好', '海岛度假'],
    flightHintHours: 4, priceLevel: 2,
    activities: [
      { id: 'ph-a1', title: '攀牙湾皮划艇', type: 'tour', desc: '穿行石灰岩溶洞与红树林。', durationHint: '一天' },
      { id: 'ph-a2', title: '神仙半岛日落', type: 'experience', desc: '普吉最南端看安达曼海落日。', durationHint: '傍晚' },
    ],
    facilities: [
      { id: 'ph-f1', name: 'Kata Rocks', type: 'hotel', lat: 7.81, lng: 98.30 },
      { id: 'ph-f2', name: 'Bangla Road 酒吧街', type: 'bar', lat: 7.89, lng: 98.30 },
    ],
  },
  {
    id: 'phiphi', name: '皮皮岛', nameLocal: 'เกาะพีพี', country: '泰国',
    lat: 7.7407, lng: 98.7784, heroImage: img('phi-phi,thailand', 23),
    shortPitch: '《海滩》取景地，石灰岩环抱的玛雅湾。',
    description:
      '由皮皮岛与皮皮莱组成，陡峭的石灰岩崖壁包裹着翡翠色海湾。玛雅湾因电影闻名，浮潜与攀岩都是亮点。',
    bestSeason: [11, 12, 1, 2, 3], tags: ['浮潜', '摄影', '跳岛', '海岛度假'],
    flightHintHours: 5, priceLevel: 2,
    activities: [
      { id: 'pp-a1', title: '玛雅湾浮潜', type: 'experience', desc: '在《海滩》取景地浮潜看珊瑚。', durationHint: '半天' },
      { id: 'pp-a2', title: '维京洞跳岛', type: 'island-hopping', desc: '环游皮皮莱与竹子岛。', durationHint: '一天' },
    ],
    facilities: [
      { id: 'pp-f1', name: 'Phi Phi Island Village', type: 'hotel', lat: 7.74, lng: 98.77 },
      { id: 'pp-f2', name: '玛雅湾潜点', type: 'dive-site', lat: 7.68, lng: 98.76 },
    ],
  },
  {
    id: 'samui', name: '苏梅岛', nameLocal: 'เกาะสมุย', country: '泰国',
    lat: 9.5120, lng: 100.0136, heroImage: img('koh-samui,thailand', 24),
    shortPitch: '椰林白沙与满月派对的热带据点。',
    description:
      '泰国湾的第二大岛，查汶海滩热闹、北部相对静谧。以此跳岛去涛岛潜水、帕岸岛满月派对，椰子与水疗是日常。',
    bestSeason: [2, 3, 4, 7, 8], tags: ['夜生活', '潜水', '海岛度假', '美食'],
    flightHintHours: 5, priceLevel: 2,
    activities: [
      { id: 'sa-a1', title: '安通国家海洋公园', type: 'tour', desc: '42 座石灰岩岛屿与翡翠湖。', durationHint: '一天' },
      { id: 'sa-a2', title: '涛岛潜水考证', type: 'experience', desc: '世界知名的平价潜水胜地。', durationHint: '多天' },
    ],
    facilities: [
      { id: 'sa-f1', name: 'Four Seasons Koh Samui', type: 'hotel', lat: 9.61, lng: 99.95 },
      { id: 'sa-f2', name: 'Chaweng 海滩酒吧', type: 'bar', lat: 9.53, lng: 100.06 },
    ],
  },
  {
    id: 'langkawi', name: '兰卡威', nameLocal: 'Langkawi', country: '马来西亚',
    lat: 6.3500, lng: 99.8000, heroImage: img('langkawi,malaysia', 25),
    shortPitch: '免税天堂与天空之桥，雨林伴海岛。',
    description:
      '马来西亚西北海域的群岛，地质公园、缆车天空之桥与红树林并存，免税购物是额外加分。',
    bestSeason: [11, 12, 1, 2, 3], tags: ['亲子', '预算友好', '徒步', '海岛度假'],
    flightHintHours: 5, priceLevel: 2,
    activities: [
      { id: 'la-a1', title: '天空之桥缆车', type: 'tour', desc: '登顶俯瞰群岛与安达曼海。', durationHint: '半天' },
      { id: 'la-a2', title: '红树林地质之旅', type: 'experience', desc: '溶洞、鹰群与红树林生态。', durationHint: '半天' },
    ],
    facilities: [
      { id: 'la-f1', name: 'The Datai Langkawi', type: 'hotel', lat: 6.42, lng: 99.69 },
      { id: 'la-f2', name: 'Cenang 海滩步道', type: 'trail', lat: 6.29, lng: 99.73 },
    ],
  },
  {
    id: 'elnido', name: '爱妮岛', nameLocal: 'El Nido', country: '菲律宾',
    lat: 11.1949, lng: 119.4013, heroImage: img('el-nido,palawan', 26),
    shortPitch: '巴拉望的喀斯特泻湖，跳岛天花板。',
    description:
      '巴拉望北端，耸立海中的石灰岩崖与隐秘泻湖让它常年位居世界最美海岛榜单。跳岛 Tour A/B/C/D 是必玩。',
    bestSeason: [11, 12, 1, 2, 3, 4], tags: ['跳岛', '浮潜', '摄影', '海岛度假'],
    flightHintHours: 5, priceLevel: 2,
    activities: [
      { id: 'en-a1', title: '大小泻湖 Tour A', type: 'island-hopping', desc: '划皮划艇进入隐秘泻湖。', durationHint: '一天' },
      { id: 'en-a2', title: '隐秘海滩浮潜', type: 'experience', desc: '钻过石缝抵达秘境沙滩。', durationHint: '半天' },
    ],
    facilities: [
      { id: 'en-f1', name: 'El Nido Resorts Pangulasian', type: 'hotel', lat: 11.22, lng: 119.34 },
      { id: 'en-f2', name: 'Big Lagoon 潜点', type: 'dive-site', lat: 11.18, lng: 119.39 },
    ],
  },
  {
    id: 'boracay', name: '长滩岛', nameLocal: 'Boracay', country: '菲律宾',
    lat: 11.9674, lng: 121.9248, heroImage: img('boracay,philippines', 27),
    shortPitch: '四公里白沙滩，细如面粉的海岸。',
    description:
      '以「白沙滩」闻名，沙质细如面粉、海水分层。整治后环境改善，白天浮潜帆船、傍晚散步看日落、夜晚沙滩酒吧。',
    bestSeason: [11, 12, 1, 2, 3, 4], tags: ['预算友好', '海岛度假', '潜水', '夜生活'],
    flightHintHours: 4, priceLevel: 1,
    activities: [
      { id: 'bo-a1', title: '帆船日落巡航', type: 'tour', desc: '乘传统 Paraw 帆船看落日。', durationHint: '2 小时' },
      { id: 'bo-a2', title: '环岛跳岛浮潜', type: 'island-hopping', desc: '鳄鱼岛、水晶湾多点浮潜。', durationHint: '一天' },
    ],
    facilities: [
      { id: 'bo-f1', name: 'Shangri-La Boracay', type: 'hotel', lat: 11.99, lng: 121.91 },
      { id: 'bo-f2', name: 'White Beach 酒吧街', type: 'bar', lat: 11.96, lng: 121.92 },
      { id: 'bo-f3', name: 'Mount Luho 观景步道', type: 'trail', lat: 11.98, lng: 121.93 },
    ],
  },
  {
    id: 'cebu', name: '宿务', nameLocal: 'Cebu', country: '菲律宾',
    lat: 10.3157, lng: 123.8854, heroImage: img('cebu,philippines', 28),
    shortPitch: '鲸鲨与瀑布，跳岛与潜水的中枢。',
    description:
      '菲律宾中部门户，欧斯陆与鲸鲨同游、卡瓦山瀑布溯溪、墨宝沙丁鱼风暴，是冒险型海岛玩家的天堂。',
    bestSeason: [12, 1, 2, 3, 4, 5], tags: ['潜水', '冒险', '预算友好', '跳岛'],
    flightHintHours: 4, priceLevel: 1,
    activities: [
      { id: 'ce-a1', title: '墨宝沙丁鱼风暴', type: 'experience', desc: '与百万沙丁鱼群共潜。', durationHint: '半天' },
      { id: 'ce-a2', title: '卡瓦山瀑布溯溪', type: 'experience', desc: '在松石绿瀑布间跳水。', durationHint: '一天' },
    ],
    facilities: [
      { id: 'ce-f1', name: 'Shangri-La Mactan', type: 'hotel', lat: 10.31, lng: 124.02 },
      { id: 'ce-f2', name: 'Moalboal 潜点', type: 'dive-site', lat: 9.95, lng: 123.39 },
    ],
  },
  {
    id: 'lombok', name: '龙目岛', nameLocal: 'Lombok', country: '印度尼西亚',
    lat: -8.6500, lng: 116.3249, heroImage: img('lombok,indonesia', 29),
    shortPitch: '巴厘隔壁的清净版，配吉利三岛。',
    description:
      '比巴厘更安静、原生，林贾尼火山徒步与南部冲浪海滩出名，旁边的吉利三岛是浮潜与无车小岛的代表。',
    bestSeason: [5, 6, 7, 8, 9], tags: ['冲浪', '徒步', '浮潜', '预算友好'],
    flightHintHours: 6, priceLevel: 2,
    activities: [
      { id: 'lo-a1', title: '吉利岛浮潜', type: 'island-hopping', desc: '无机动车的小岛与海龟。', durationHint: '一天' },
      { id: 'lo-a2', title: '林贾尼火山徒步', type: 'experience', desc: '攀登活火山看火口湖。', durationHint: '多天' },
    ],
    facilities: [
      { id: 'lo-f1', name: 'Katamaran Resort', type: 'hotel', lat: -8.36, lng: 116.07 },
      { id: 'lo-f2', name: 'Gili Trawangan 潜点', type: 'dive-site', lat: -8.35, lng: 116.04 },
    ],
  },
  {
    id: 'komodo', name: '科莫多', nameLocal: 'Komodo', country: '印度尼西亚',
    lat: -8.5500, lng: 119.4890, heroImage: img('komodo,indonesia', 30),
    shortPitch: '巨蜥、粉红沙滩与世界级潜点。',
    description:
      '世界遗产国家公园，唯一能见到科莫多巨蜥的地方，粉红沙滩与帕达尔岛观景台是网红打卡点，水下生态极其丰富。',
    bestSeason: [4, 5, 6, 7, 8, 9], tags: ['潜水', '冒险', '摄影', '跳岛'],
    flightHintHours: 7, priceLevel: 3,
    activities: [
      { id: 'ko-a1', title: '帕达尔岛观景徒步', type: 'experience', desc: '登顶拍三色海湾经典画面。', durationHint: '半天' },
      { id: 'ko-a2', title: '巨蜥追踪', type: 'tour', desc: '在护林员带领下近距离观察科莫多龙。', durationHint: '半天' },
    ],
    facilities: [
      { id: 'ko-f1', name: 'Labuan Bajo 海景酒店', type: 'hotel', lat: -8.49, lng: 119.88 },
      { id: 'ko-f2', name: 'Batu Bolong 潜点', type: 'dive-site', lat: -8.53, lng: 119.66 },
    ],
  },
  {
    id: 'phuquoc', name: '富国岛', nameLocal: 'Phú Quốc', country: '越南',
    lat: 10.2899, lng: 103.9840, heroImage: img('phu-quoc,vietnam', 31),
    shortPitch: '越南最大岛，新晋海岛度假黑马。',
    description:
      '泰国湾里的越南岛屿，长滩、跨海缆车与免签政策让它迅速走红，性价比高、开发新、适合家庭。',
    bestSeason: [11, 12, 1, 2, 3], tags: ['亲子', '预算友好', '海岛度假', '美食'],
    flightHintHours: 4, priceLevel: 2,
    activities: [
      { id: 'pq-a1', title: '跨海缆车', type: 'tour', desc: '乘世界最长跨海缆车去香岛。', durationHint: '半天' },
      { id: 'pq-a2', title: '南岛跳岛浮潜', type: 'island-hopping', desc: 'An Thoi 群岛浮潜。', durationHint: '一天' },
    ],
    facilities: [
      { id: 'pq-f1', name: 'JW Marriott Phu Quoc', type: 'hotel', lat: 10.05, lng: 104.02 },
      { id: 'pq-f2', name: 'Sao Beach', type: 'trail', lat: 10.05, lng: 104.04 },
    ],
  },
  {
    id: 'penang', name: '槟城', nameLocal: 'Pulau Pinang', country: '马来西亚',
    lat: 5.4164, lng: 100.3327, heroImage: img('penang,malaysia', 32),
    shortPitch: '美食之都乔治市，南洋文化海岛。',
    description:
      '世界遗产乔治市的街头壁画与娘惹文化，加上街头美食的盛名，让槟城成为「吃」与「逛」并重的文化型海岛。',
    bestSeason: [12, 1, 2, 3], tags: ['美食', '文化', '预算友好'],
    flightHintHours: 5, priceLevel: 1,
    activities: [
      { id: 'pe-a1', title: '乔治市壁画漫步', type: 'experience', desc: '寻找街头艺术与骑楼老店。', durationHint: '半天' },
      { id: 'pe-a2', title: '街头美食之旅', type: 'tour', desc: '炒粿条、亚参叻沙一路吃。', durationHint: '半天' },
    ],
    facilities: [
      { id: 'pe-f1', name: 'Eastern & Oriental Hotel', type: 'hotel', lat: 5.42, lng: 100.34 },
      { id: 'pe-f2', name: 'Gurney Drive 大排档', type: 'bar', lat: 5.44, lng: 100.31 },
    ],
  },

  // ---------------- 东亚 ----------------
  {
    id: 'okinawa', name: '冲绳', nameLocal: '沖縄', country: '日本',
    lat: 26.2124, lng: 127.6809, heroImage: img('okinawa,japan', 41),
    shortPitch: '亚洲门口的碧海白沙，干净又松弛。',
    description:
      '日本最南端的群岛，琉球文化、美式风味与热带海洋交汇。美丽海水族馆、座间味鲸鲨潜水、古宇利跨海大桥，距离近、节奏松弛。',
    bestSeason: [4, 5, 6, 9, 10, 11], tags: ['亲子', '潜水', '美食', '海岛度假'],
    flightHintHours: 3, priceLevel: 2,
    activities: [
      { id: 'o-a1', title: '青之洞窟浮潜', type: 'experience', desc: '真荣田岬的蓝洞，阳光折射的蓝。', durationHint: '半天' },
      { id: 'o-a2', title: '庆良间群岛跳岛', type: 'island-hopping', desc: '世界级透明海水。', durationHint: '一天' },
    ],
    facilities: [
      { id: 'o-f1', name: 'Hoshinoya Okinawa', type: 'hotel', lat: 26.36, lng: 127.72 },
      { id: 'o-f2', name: '美国村酒吧街', type: 'bar', lat: 26.32, lng: 127.76 },
      { id: 'o-f3', name: '万座毛海崖步道', type: 'trail', lat: 26.5, lng: 127.85 },
    ],
  },
  {
    id: 'jeju', name: '济州岛', nameLocal: '제주도', country: '韩国',
    lat: 33.4996, lng: 126.5312, heroImage: img('jeju,korea', 42),
    shortPitch: '火山岛与海女文化，首尔人的后花园。',
    description:
      '韩国最大岛，汉拿山火山、熔岩海岸与油菜花田，海女文化与世界遗产火山地貌让它兼具自然与人文。',
    bestSeason: [4, 5, 6, 9, 10], tags: ['亲子', '徒步', '美食', '文化'],
    flightHintHours: 2, priceLevel: 2,
    activities: [
      { id: 'je-a1', title: '城山日出峰', type: 'experience', desc: '火山口看海上日出。', durationHint: '半天' },
      { id: 'je-a2', title: 'Olle 海岸步道', type: 'experience', desc: '沿熔岩海岸徒步。', durationHint: '一天' },
    ],
    facilities: [
      { id: 'je-f1', name: 'Grand Hyatt Jeju', type: 'hotel', lat: 33.49, lng: 126.49 },
      { id: 'je-f2', name: '汉拿山步道', type: 'trail', lat: 33.36, lng: 126.53 },
    ],
  },
  {
    id: 'sanya', name: '三亚', nameLocal: 'Sanya', country: '中国',
    lat: 18.2528, lng: 109.5119, heroImage: img('sanya,hainan', 43),
    shortPitch: '中国的热带海滨，免签免税双加持。',
    description:
      '海南岛南端，亚龙湾、海棠湾的细沙与高端度假村集群，免税购物与短途便利让它成为国内度假首选。',
    bestSeason: [10, 11, 12, 1, 2, 3], tags: ['亲子', '奢华', '海岛度假', '美食'],
    flightHintHours: 3, priceLevel: 2,
    activities: [
      { id: 'sy-a1', title: '蜈支洲岛潜水', type: 'experience', desc: '清澈海域浮潜与水上项目。', durationHint: '一天' },
      { id: 'sy-a2', title: '亚龙湾海滩日', type: 'experience', desc: '细白沙滩与高端度假村。', durationHint: '一天' },
    ],
    facilities: [
      { id: 'sy-f1', name: 'Atlantis Sanya', type: 'hotel', lat: 18.30, lng: 109.74 },
      { id: 'sy-f2', name: '蜈支洲岛潜点', type: 'dive-site', lat: 18.31, lng: 109.76 },
    ],
  },

  // ---------------- 太平洋 / 大洋洲 ----------------
  {
    id: 'borabora', name: '波拉波拉', nameLocal: 'Bora Bora', country: '法属波利尼西亚',
    lat: -16.5004, lng: -151.7415, heroImage: img('bora-bora,polynesia', 51),
    shortPitch: '泻湖中央的圣山，水上屋的鼻祖。',
    description:
      '南太平洋的明珠，奥特玛努火山被翡翠色泻湖环抱，水上别墅在此诞生，是顶级蜜月的代名词。',
    bestSeason: [5, 6, 7, 8, 9, 10], tags: ['蜜月', '奢华', '浮潜', '海岛度假'],
    flightHintHours: 18, priceLevel: 4,
    activities: [
      { id: 'bb-a1', title: '泻湖鲨鱼魟鱼共游', type: 'experience', desc: '在浅泻湖与黑鳍鲨、魔鬼鱼同游。', durationHint: '半天' },
      { id: 'bb-a2', title: '环礁日落巡航', type: 'tour', desc: '帆船环游泻湖看圣山落日。', durationHint: '傍晚' },
    ],
    facilities: [
      { id: 'bb-f1', name: 'Four Seasons Bora Bora', type: 'hotel', lat: -16.47, lng: -151.71 },
      { id: 'bb-f2', name: 'Coral Gardens 潜点', type: 'dive-site', lat: -16.49, lng: -151.74 },
    ],
  },
  {
    id: 'tahiti', name: '大溪地', nameLocal: 'Tahiti', country: '法属波利尼西亚',
    lat: -17.6509, lng: -149.4260, heroImage: img('tahiti,polynesia', 52),
    shortPitch: '高更的画与黑沙滩，波利尼西亚之心。',
    description:
      '法属波利尼西亚的主岛，火山黑沙滩、瀑布与冲浪圣地 Teahupoo，是探索周边群岛的门户。',
    bestSeason: [5, 6, 7, 8, 9], tags: ['冲浪', '文化', '徒步', '海岛度假'],
    flightHintHours: 18, priceLevel: 3,
    activities: [
      { id: 'ta-a1', title: 'Teahupoo 观浪', type: 'experience', desc: '世界顶级冲浪点的巨浪。', durationHint: '半天' },
      { id: 'ta-a2', title: '内陆瀑布之旅', type: 'tour', desc: '4WD 穿越火山雨林。', durationHint: '一天' },
    ],
    facilities: [
      { id: 'ta-f1', name: 'InterContinental Tahiti', type: 'hotel', lat: -17.56, lng: -149.61 },
      { id: 'ta-f2', name: 'Papeete 海滨集市', type: 'bar', lat: -17.53, lng: -149.57 },
    ],
  },
  {
    id: 'fiji', name: '斐济', nameLocal: 'Fiji', country: '斐济',
    lat: -17.7134, lng: 178.0650, heroImage: img('fiji,island', 53),
    shortPitch: '333 座岛的微笑国度，软珊瑚之都。',
    description:
      '南太平洋的群岛之国，以热情的岛民与世界级软珊瑚潜水闻名，亚萨瓦与玛玛努卡群岛是跳岛度假的核心。',
    bestSeason: [5, 6, 7, 8, 9, 10], tags: ['蜜月', '潜水', '亲子', '海岛度假'],
    flightHintHours: 12, priceLevel: 3,
    activities: [
      { id: 'fj-a1', title: '软珊瑚潜水', type: 'experience', desc: '彩虹礁的世界级软珊瑚。', durationHint: '半天' },
      { id: 'fj-a2', title: '亚萨瓦跳岛', type: 'island-hopping', desc: '蓝色泻湖与原生村落。', durationHint: '多天' },
    ],
    facilities: [
      { id: 'fj-f1', name: 'Likuliku Lagoon Resort', type: 'hotel', lat: -17.77, lng: 177.13 },
      { id: 'fj-f2', name: 'Rainbow Reef 潜点', type: 'dive-site', lat: -16.77, lng: 179.83 },
    ],
  },
  {
    id: 'maui', name: '茂宜岛', nameLocal: 'Maui', country: '美国·夏威夷',
    lat: 20.7984, lng: -156.3319, heroImage: img('maui,hawaii', 54),
    shortPitch: '通往天堂之路与火山日出。',
    description:
      '夏威夷第二大岛，哈纳公路、哈雷阿卡拉火山日出与冬季座头鲸是招牌，海滩与高地风光兼具。',
    bestSeason: [4, 5, 6, 9, 10], tags: ['蜜月', '徒步', '冲浪', '海岛度假'],
    flightHintHours: 13, priceLevel: 4,
    activities: [
      { id: 'ma-a1', title: '哈雷阿卡拉火山日出', type: 'experience', desc: '3000 米火山口云海日出。', durationHint: '清晨' },
      { id: 'ma-a2', title: '哈纳公路自驾', type: 'tour', desc: '600 个弯道穿越瀑布雨林。', durationHint: '一天' },
    ],
    facilities: [
      { id: 'ma-f1', name: 'Four Seasons Maui', type: 'hotel', lat: 20.69, lng: -156.44 },
      { id: 'ma-f2', name: 'Molokini 潜点', type: 'dive-site', lat: 20.63, lng: -156.49 },
    ],
  },
  {
    id: 'oahu', name: '欧胡岛', nameLocal: 'Oʻahu', country: '美国·夏威夷',
    lat: 21.4389, lng: -158.0001, heroImage: img('oahu,hawaii', 55),
    shortPitch: '威基基与冲浪发源地，夏威夷门户。',
    description:
      '夏威夷人气最高的岛，檀香山与威基基海滩、北岸的冲浪巨浪、珍珠港历史，城市与海岛体验并存。',
    bestSeason: [4, 5, 6, 9, 10], tags: ['冲浪', '亲子', '文化', '海岛度假'],
    flightHintHours: 12, priceLevel: 3,
    activities: [
      { id: 'oa-a1', title: '钻石头山徒步', type: 'experience', desc: '登顶俯瞰威基基海岸。', durationHint: '半天' },
      { id: 'oa-a2', title: '北岸观浪', type: 'experience', desc: '冬季巨浪与冲浪大赛。', durationHint: '半天' },
    ],
    facilities: [
      { id: 'oa-f1', name: 'Halekulani', type: 'hotel', lat: 21.28, lng: -157.83 },
      { id: 'oa-f2', name: 'Waikiki 海滩酒吧', type: 'bar', lat: 21.27, lng: -157.82 },
    ],
  },
  {
    id: 'whitsundays', name: '圣灵群岛', nameLocal: 'Whitsundays', country: '澳大利亚',
    lat: -20.2840, lng: 148.7610, heroImage: img('whitsundays,australia', 56),
    shortPitch: '大堡礁心岛与白天堂沙滩。',
    description:
      '大堡礁中心的 74 座岛屿，白天堂沙滩的硅沙白到刺眼，心形礁是空中视角的浪漫地标。',
    bestSeason: [4, 5, 6, 7, 8, 9, 10], tags: ['蜜月', '浮潜', '摄影', '海岛度假'],
    flightHintHours: 12, priceLevel: 4,
    activities: [
      { id: 'wh-a1', title: '白天堂沙滩巡游', type: 'tour', desc: '硅沙白滩与潮汐沙洲。', durationHint: '一天' },
      { id: 'wh-a2', title: '大堡礁外礁浮潜', type: 'experience', desc: '直升机+浮潜看心形礁。', durationHint: '一天' },
    ],
    facilities: [
      { id: 'wh-f1', name: 'qualia Hamilton Island', type: 'hotel', lat: -20.35, lng: 148.95 },
      { id: 'wh-f2', name: 'Hardy Reef 潜点', type: 'dive-site', lat: -19.75, lng: 149.20 },
    ],
  },
  {
    id: 'palau', name: '帕劳', nameLocal: 'Palau', country: '帕劳',
    lat: 7.5150, lng: 134.5825, heroImage: img('palau,island', 57),
    shortPitch: '水母湖与牛奶湖，潜水员的圣地。',
    description:
      '西太平洋的群岛国家，无毒水母湖、火山泥牛奶湖与世界顶级的洛克群岛潜点，海洋保护做得极好。',
    bestSeason: [11, 12, 1, 2, 3, 4], tags: ['潜水', '浮潜', '蜜月', '海岛度假'],
    flightHintHours: 5, priceLevel: 3,
    activities: [
      { id: 'pa-a1', title: '无毒水母湖', type: 'experience', desc: '与百万金黄水母共游。', durationHint: '半天' },
      { id: 'pa-a2', title: '洛克群岛潜水', type: 'experience', desc: '蓝角、德国水道大物潜。', durationHint: '一天' },
    ],
    facilities: [
      { id: 'pa-f1', name: 'Palau Pacific Resort', type: 'hotel', lat: 7.33, lng: 134.45 },
      { id: 'pa-f2', name: 'Blue Corner 潜点', type: 'dive-site', lat: 7.13, lng: 134.22 },
    ],
  },
  {
    id: 'rarotonga', name: '拉罗汤加', nameLocal: 'Rarotonga', country: '库克群岛',
    lat: -21.2367, lng: -159.7777, heroImage: img('rarotonga,cook-islands', 58),
    shortPitch: '南太平洋的低调天堂，泻湖环抱。',
    description:
      '库克群岛主岛，火山峰被翡翠泻湖与白沙环绕，节奏极慢、游客稀少，是逃离人潮的蜜月秘境。',
    bestSeason: [5, 6, 7, 8, 9], tags: ['蜜月', '浮潜', '海岛度假', '徒步'],
    flightHintHours: 16, priceLevel: 3,
    activities: [
      { id: 'ra-a1', title: 'Muri 泻湖浮潜', type: 'experience', desc: '在保护区泻湖与热带鱼共游。', durationHint: '半天' },
      { id: 'ra-a2', title: '跨岛丛林徒步', type: 'experience', desc: '穿越火山脊的针峰步道。', durationHint: '半天' },
    ],
    facilities: [
      { id: 'ra-f1', name: 'Pacific Resort Rarotonga', type: 'hotel', lat: -21.25, lng: -159.74 },
      { id: 'ra-f2', name: 'Muri Lagoon 潜点', type: 'dive-site', lat: -21.26, lng: -159.73 },
    ],
  },

  // ---------------- 地中海 / 欧洲 ----------------
  {
    id: 'santorini', name: '圣托里尼', nameLocal: 'Σαντορίνη', country: '希腊',
    lat: 36.3932, lng: 25.4615, heroImage: img('santorini,greece', 61),
    shortPitch: '蓝白悬崖小镇，爱琴海最上镜的日落。',
    description:
      '火山喷发塑造的新月形海岛。伊亚镇白墙蓝顶层叠在火山口悬崖上，傍晚整座小镇涌向海边看那场著名日落。',
    bestSeason: [5, 6, 7, 9, 10], tags: ['蜜月', '摄影', '美食', '文化'],
    flightHintHours: 13, priceLevel: 3,
    activities: [
      { id: 's-a1', title: '伊亚镇日落漫步', type: 'experience', desc: '沿悬崖小巷等待爱琴海日落。', durationHint: '傍晚' },
      { id: 's-a2', title: '火山口游船', type: 'tour', desc: '帆船环游火山口+温泉。', durationHint: '半天' },
    ],
    facilities: [
      { id: 's-f1', name: 'Canaves Oia Suites', type: 'hotel', lat: 36.46, lng: 25.37 },
      { id: 's-f2', name: 'Sunset Bar Oia', type: 'bar', lat: 36.46, lng: 25.37 },
      { id: 's-f3', name: 'Fira–Oia 悬崖步道', type: 'trail', lat: 36.42, lng: 25.43 },
    ],
  },
  {
    id: 'mykonos', name: '米克诺斯', nameLocal: 'Μύκονος', country: '希腊',
    lat: 37.4467, lng: 25.3289, heroImage: img('mykonos,greece', 62),
    shortPitch: '风车与白巷，爱琴海的派对之岛。',
    description:
      '基克拉迪群岛中最时髦的一座，白色小镇、风车与海滩俱乐部并存，夜生活在希腊群岛里首屈一指。',
    bestSeason: [5, 6, 7, 8, 9], tags: ['夜生活', '摄影', '奢华', '海岛度假'],
    flightHintHours: 13, priceLevel: 3,
    activities: [
      { id: 'my-a1', title: '小威尼斯日落', type: 'experience', desc: '海边白屋与风车的黄昏。', durationHint: '傍晚' },
      { id: 'my-a2', title: '海滩俱乐部', type: 'experience', desc: 'Paradise 海滩的派对氛围。', durationHint: '一天' },
    ],
    facilities: [
      { id: 'my-f1', name: 'Cavo Tagoo', type: 'hotel', lat: 37.45, lng: 25.32 },
      { id: 'my-f2', name: 'Scorpios 海滩酒吧', type: 'bar', lat: 37.40, lng: 25.35 },
    ],
  },
  {
    id: 'crete', name: '克里特', nameLocal: 'Κρήτη', country: '希腊',
    lat: 35.2401, lng: 24.8093, heroImage: img('crete,greece', 63),
    shortPitch: '米诺斯文明与粉色沙滩的大岛。',
    description:
      '希腊最大岛，克诺索斯的米诺斯遗迹、峡谷徒步与 Elafonisi 粉沙滩并存，文化与自然都厚重。',
    bestSeason: [5, 6, 7, 9, 10], tags: ['文化', '徒步', '美食', '海岛度假'],
    flightHintHours: 13, priceLevel: 2,
    activities: [
      { id: 'cr-a1', title: '克诺索斯王宫', type: 'tour', desc: '探访米诺斯文明遗址。', durationHint: '半天' },
      { id: 'cr-a2', title: 'Samaria 峡谷徒步', type: 'experience', desc: '欧洲最长峡谷之一。', durationHint: '一天' },
    ],
    facilities: [
      { id: 'cr-f1', name: 'Domes of Elounda', type: 'hotel', lat: 35.26, lng: 25.73 },
      { id: 'cr-f2', name: 'Elafonisi 海滩步道', type: 'trail', lat: 35.27, lng: 23.54 },
    ],
  },
  {
    id: 'ibiza', name: '伊维萨', nameLocal: 'Eivissa', country: '西班牙',
    lat: 38.9067, lng: 1.4206, heroImage: img('ibiza,spain', 64),
    shortPitch: '地中海的电音圣地与隐秘海湾。',
    description:
      '巴利阿里群岛之一，白天是隐秘海湾与世界遗产老城，夜晚是全球顶级俱乐部的电音天堂，反差极大。',
    bestSeason: [5, 6, 7, 8, 9], tags: ['夜生活', '海岛度假', '摄影'],
    flightHintHours: 14, priceLevel: 3,
    activities: [
      { id: 'ib-a1', title: 'Es Vedrà 观景', type: 'experience', desc: '神秘巨岩前的日落。', durationHint: '傍晚' },
      { id: 'ib-a2', title: '顶级俱乐部之夜', type: 'experience', desc: 'Pacha、Ushuaïa 的电音现场。', durationHint: '夜晚' },
    ],
    facilities: [
      { id: 'ib-f1', name: 'Six Senses Ibiza', type: 'hotel', lat: 39.10, lng: 1.43 },
      { id: 'ib-f2', name: 'Ushuaïa 海滩俱乐部', type: 'bar', lat: 38.88, lng: 1.41 },
    ],
  },
  {
    id: 'mallorca', name: '马略卡', nameLocal: 'Mallorca', country: '西班牙',
    lat: 39.6953, lng: 3.0176, heroImage: img('mallorca,spain', 65),
    shortPitch: '山海兼得的巴利阿里之王。',
    description:
      '巴利阿里最大岛，特拉蒙塔纳山脉的世界遗产景观、隐秘的钙华海湾 Calo 与帕尔马老城兼具，骑行胜地。',
    bestSeason: [5, 6, 7, 9, 10], tags: ['徒步', '美食', '海岛度假', '亲子'],
    flightHintHours: 14, priceLevel: 3,
    activities: [
      { id: 'ml-a1', title: 'Sa Calobra 海湾', type: 'tour', desc: '盘山公路抵达隐秘峡湾。', durationHint: '一天' },
      { id: 'ml-a2', title: '帕尔马老城漫步', type: 'experience', desc: '哥特大教堂与街巷。', durationHint: '半天' },
    ],
    facilities: [
      { id: 'ml-f1', name: 'Belmond La Residencia', type: 'hotel', lat: 39.75, lng: 2.64 },
      { id: 'ml-f2', name: 'Serra de Tramuntana 步道', type: 'trail', lat: 39.78, lng: 2.70 },
    ],
  },
  {
    id: 'sardinia', name: '撒丁岛', nameLocal: 'Sardegna', country: '意大利',
    lat: 40.1209, lng: 9.0129, heroImage: img('sardinia,italy', 66),
    shortPitch: '翡翠海岸，地中海的加勒比。',
    description:
      '意大利第二大岛，翡翠海岸 Costa Smeralda 的粉白沙与松石绿海媲美加勒比，内陆有史前石塔遗迹。',
    bestSeason: [5, 6, 7, 8, 9], tags: ['奢华', '海岛度假', '美食', '摄影'],
    flightHintHours: 14, priceLevel: 3,
    activities: [
      { id: 'sd-a1', title: '翡翠海岸跳岛', type: 'island-hopping', desc: 'La Maddalena 群岛巡游。', durationHint: '一天' },
      { id: 'sd-a2', title: '粉色沙滩', type: 'experience', desc: 'Spiaggia Rosa 的粉色细沙。', durationHint: '半天' },
    ],
    facilities: [
      { id: 'sd-f1', name: 'Hotel Cala di Volpe', type: 'hotel', lat: 41.10, lng: 9.54 },
      { id: 'sd-f2', name: 'La Maddalena 潜点', type: 'dive-site', lat: 41.21, lng: 9.40 },
    ],
  },
  {
    id: 'sicily', name: '西西里', nameLocal: 'Sicilia', country: '意大利',
    lat: 37.6000, lng: 14.0154, heroImage: img('sicily,italy', 67),
    shortPitch: '活火山、希腊神庙与极致美食。',
    description:
      '地中海最大岛，埃特纳活火山、阿格里真托神庙谷与陶尔米纳的悬崖海景，加上教父式的美食与历史厚度。',
    bestSeason: [4, 5, 6, 9, 10], tags: ['文化', '美食', '徒步', '海岛度假'],
    flightHintHours: 14, priceLevel: 2,
    activities: [
      { id: 'si-a1', title: '埃特纳火山', type: 'experience', desc: '攀登欧洲最高活火山。', durationHint: '一天' },
      { id: 'si-a2', title: '陶尔米纳古剧场', type: 'tour', desc: '希腊剧场远眺火山与海。', durationHint: '半天' },
    ],
    facilities: [
      { id: 'si-f1', name: 'San Domenico Palace', type: 'hotel', lat: 37.85, lng: 15.29 },
      { id: 'si-f2', name: 'Isola Bella 海滩', type: 'trail', lat: 37.85, lng: 15.30 },
    ],
  },
  {
    id: 'capri', name: '卡普里', nameLocal: 'Capri', country: '意大利',
    lat: 40.5532, lng: 14.2222, heroImage: img('capri,italy', 68),
    shortPitch: '蓝洞与海蚀石，那不勒斯湾的明珠。',
    description:
      '那不勒斯湾的小岛，蓝洞 Grotta Azzurra 的荧光蓝、法拉廖尼海蚀柱与高地步道，是意式优雅的缩影。',
    bestSeason: [5, 6, 9, 10], tags: ['奢华', '摄影', '海岛度假', '徒步'],
    flightHintHours: 14, priceLevel: 4,
    activities: [
      { id: 'ca-a1', title: '蓝洞泛舟', type: 'experience', desc: '小船驶入荧光蓝的海蚀洞。', durationHint: '半天' },
      { id: 'ca-a2', title: '法拉廖尼海蚀柱游船', type: 'tour', desc: '环岛穿越天然石拱。', durationHint: '半天' },
    ],
    facilities: [
      { id: 'ca-f1', name: 'Capri Palace', type: 'hotel', lat: 40.55, lng: 14.22 },
      { id: 'ca-f2', name: 'Via Krupp 步道', type: 'trail', lat: 40.54, lng: 14.24 },
    ],
  },
  {
    id: 'malta', name: '马耳他', nameLocal: 'Malta', country: '马耳他',
    lat: 35.9375, lng: 14.3754, heroImage: img('malta,island', 69),
    shortPitch: '骑士团的石城与蓝窗，地中海十字路口。',
    description:
      '地中海中心的岛国，瓦莱塔的世界遗产石城、蓝洞与戈佐岛，骑士团历史与英语环境让它兼具人文与便利。',
    bestSeason: [5, 6, 9, 10], tags: ['文化', '潜水', '海岛度假', '美食'],
    flightHintHours: 14, priceLevel: 2,
    activities: [
      { id: 'mt-a1', title: '瓦莱塔老城', type: 'tour', desc: '骑士团石城与大港。', durationHint: '半天' },
      { id: 'mt-a2', title: '蓝洞游船', type: 'experience', desc: '石灰岩海蚀洞与潜水。', durationHint: '半天' },
    ],
    facilities: [
      { id: 'mt-f1', name: 'The Phoenicia Malta', type: 'hotel', lat: 35.90, lng: 14.51 },
      { id: 'mt-f2', name: 'Blue Hole 潜点', type: 'dive-site', lat: 36.05, lng: 14.19 },
    ],
  },
  {
    id: 'madeira', name: '马德拉', nameLocal: 'Madeira', country: '葡萄牙',
    lat: 32.7607, lng: -16.9595, heroImage: img('madeira,portugal', 70),
    shortPitch: '大西洋的花园岛，悬崖与水渠步道。',
    description:
      '葡萄牙的大西洋火山岛，常年温润，Levada 水渠步道穿越月桂林,悬崖玻璃观景台 Cabo Girão 惊险，马德拉葡萄酒闻名。',
    bestSeason: [4, 5, 6, 7, 8, 9, 10], tags: ['徒步', '摄影', '美食', '海岛度假'],
    flightHintHours: 16, priceLevel: 2,
    activities: [
      { id: 'md-a1', title: 'Levada 水渠徒步', type: 'experience', desc: '沿古老灌溉渠穿越云雾森林。', durationHint: '一天' },
      { id: 'md-a2', title: 'Cabo Girão 玻璃台', type: 'tour', desc: '欧洲最高海崖玻璃观景台。', durationHint: '半天' },
    ],
    facilities: [
      { id: 'md-f1', name: "Belmond Reid's Palace", type: 'hotel', lat: 32.63, lng: -16.92 },
      { id: 'md-f2', name: 'Pico do Arieiro 步道', type: 'trail', lat: 32.73, lng: -16.93 },
    ],
  },
  {
    id: 'tenerife', name: '特内里费', nameLocal: 'Tenerife', country: '西班牙',
    lat: 28.2916, lng: -16.6291, heroImage: img('tenerife,canary', 71),
    shortPitch: '西班牙最高峰与火山黑沙滩。',
    description:
      '加那利群岛最大岛，泰德火山是西班牙最高峰，火山黑沙与金沙海滩并存，四季如春、观鲸胜地。',
    bestSeason: [3, 4, 5, 6, 9, 10, 11], tags: ['徒步', '亲子', '海岛度假', '冒险'],
    flightHintHours: 16, priceLevel: 2,
    activities: [
      { id: 'te-a1', title: '泰德火山缆车', type: 'tour', desc: '登顶 3700 米火山口。', durationHint: '一天' },
      { id: 'te-a2', title: '观鲸出海', type: 'experience', desc: '常驻的领航鲸与海豚。', durationHint: '半天' },
    ],
    facilities: [
      { id: 'te-f1', name: 'The Ritz-Carlton Abama', type: 'hotel', lat: 28.18, lng: -16.79 },
      { id: 'te-f2', name: 'Teide 国家公园步道', type: 'trail', lat: 28.27, lng: -16.64 },
    ],
  },
  {
    id: 'corfu', name: '科孚', nameLocal: 'Κέρκυρα', country: '希腊',
    lat: 39.6243, lng: 19.9217, heroImage: img('corfu,greece', 72),
    shortPitch: '爱奥尼亚的绿岛，威尼斯风老城。',
    description:
      '爱奥尼亚海的绿色岛屿，威尼斯、法国与英国留下的痕迹让老城成为世界遗产，海湾如 Paleokastritsa 清澈迷人。',
    bestSeason: [5, 6, 7, 9, 10], tags: ['文化', '海岛度假', '美食', '亲子'],
    flightHintHours: 14, priceLevel: 2,
    activities: [
      { id: 'co-a1', title: '科孚老城漫步', type: 'tour', desc: '威尼斯城堡与拱廊街。', durationHint: '半天' },
      { id: 'co-a2', title: 'Paleokastritsa 海湾', type: 'experience', desc: '修道院崖下的清澈海湾。', durationHint: '半天' },
    ],
    facilities: [
      { id: 'co-f1', name: 'Angsana Corfu', type: 'hotel', lat: 39.57, lng: 19.90 },
      { id: 'co-f2', name: 'Old Town 海滨', type: 'trail', lat: 39.62, lng: 19.92 },
    ],
  },
  {
    id: 'cyprus', name: '塞浦路斯', nameLocal: 'Κύπρος', country: '塞浦路斯',
    lat: 35.1264, lng: 33.4299, heroImage: img('cyprus,island', 73),
    shortPitch: '阿芙罗狄忒的诞生地，东地中海明珠。',
    description:
      '东地中海的岛国，传说中爱神维纳斯诞生于此，古罗马遗迹、海蚀拱门与漫长的海岸线让历史与度假并存。',
    bestSeason: [4, 5, 6, 9, 10], tags: ['文化', '海岛度假', '潜水', '美食'],
    flightHintHours: 13, priceLevel: 2,
    activities: [
      { id: 'cy-a1', title: '爱神岩日落', type: 'experience', desc: '维纳斯诞生的海蚀礁石。', durationHint: '傍晚' },
      { id: 'cy-a2', title: '帕福斯古迹', type: 'tour', desc: '世界遗产马赛克与陵墓。', durationHint: '半天' },
    ],
    facilities: [
      { id: 'cy-f1', name: 'Anassa Hotel', type: 'hotel', lat: 35.05, lng: 32.34 },
      { id: 'cy-f2', name: 'Blue Lagoon 潜点', type: 'dive-site', lat: 35.06, lng: 32.32 },
    ],
  },

  // ---------------- 加勒比 / 美洲 ----------------
  {
    id: 'bahamas', name: '巴哈马', nameLocal: 'Bahamas', country: '巴哈马',
    lat: 25.0343, lng: -77.3963, heroImage: img('bahamas,beach', 81),
    shortPitch: '游泳的猪与粉色沙滩，加勒比门户。',
    description:
      '700 多座岛屿与珊瑚礁，Exuma 的游泳小猪、哈勃岛的粉色沙滩与透明浅海是社交媒体的宠儿。',
    bestSeason: [12, 1, 2, 3, 4], tags: ['亲子', '浮潜', '海岛度假', '摄影'],
    flightHintHours: 20, priceLevel: 3,
    activities: [
      { id: 'ba-a1', title: 'Exuma 游泳猪岛', type: 'island-hopping', desc: '与会游泳的小猪互动。', durationHint: '一天' },
      { id: 'ba-a2', title: '粉色沙滩', type: 'experience', desc: '哈勃岛的粉色细沙。', durationHint: '半天' },
    ],
    facilities: [
      { id: 'ba-f1', name: 'The Ocean Club', type: 'hotel', lat: 25.08, lng: -77.30 },
      { id: 'ba-f2', name: 'Thunderball Grotto 潜点', type: 'dive-site', lat: 24.18, lng: -76.46 },
    ],
  },
  {
    id: 'aruba', name: '阿鲁巴', nameLocal: 'Aruba', country: '阿鲁巴',
    lat: 12.5211, lng: -69.9683, heroImage: img('aruba,beach', 82),
    shortPitch: '一年到头阳光的快乐之岛。',
    description:
      '加勒比南端的荷属小岛，几乎不受飓风影响，棕榈海滩 Eagle Beach 常年位居世界海滩榜前列。',
    bestSeason: [1, 2, 3, 4, 5, 6, 11, 12], tags: ['海岛度假', '浮潜', '亲子', '夜生活'],
    flightHintHours: 22, priceLevel: 3,
    activities: [
      { id: 'ar-a1', title: 'Eagle Beach 海滩日', type: 'experience', desc: '标志性的分叉海葡萄树。', durationHint: '一天' },
      { id: 'ar-a2', title: '沉船浮潜', type: 'experience', desc: 'Antilla 沉船与珊瑚。', durationHint: '半天' },
    ],
    facilities: [
      { id: 'ar-f1', name: 'Bucuti & Tara Resort', type: 'hotel', lat: 12.55, lng: -70.04 },
      { id: 'ar-f2', name: 'Antilla 沉船潜点', type: 'dive-site', lat: 12.60, lng: -70.06 },
    ],
  },
  {
    id: 'barbados', name: '巴巴多斯', nameLocal: 'Barbados', country: '巴巴多斯',
    lat: 13.1939, lng: -59.5432, heroImage: img('barbados,beach', 83),
    shortPitch: '朗姆酒发源地，加勒比的英伦风。',
    description:
      '小安的列斯群岛最东端，朗姆酒的诞生地，西海岸平静、东海岸狂野适合冲浪，英式氛围浓厚。',
    bestSeason: [12, 1, 2, 3, 4], tags: ['冲浪', '美食', '海岛度假', '夜生活'],
    flightHintHours: 22, priceLevel: 3,
    activities: [
      { id: 'bd-a1', title: '海龟同游浮潜', type: 'experience', desc: '西海岸与玳瑁海龟共游。', durationHint: '半天' },
      { id: 'bd-a2', title: '朗姆酒厂之旅', type: 'tour', desc: '探访最古老的朗姆酒厂。', durationHint: '半天' },
    ],
    facilities: [
      { id: 'bd-f1', name: 'Sandy Lane', type: 'hotel', lat: 13.18, lng: -59.64 },
      { id: 'bd-f2', name: 'Carlisle Bay 潜点', type: 'dive-site', lat: 13.08, lng: -59.61 },
    ],
  },
  {
    id: 'jamaica', name: '牙买加', nameLocal: 'Jamaica', country: '牙买加',
    lat: 18.1096, lng: -77.2975, heroImage: img('jamaica,beach', 84),
    shortPitch: '雷鬼音乐的故乡，瀑布与丛林。',
    description:
      '加勒比第三大岛，雷鬼音乐与博尔特的故乡，邓恩河瀑布、蓝山咖啡与七英里海滩构成热烈的岛屿性格。',
    bestSeason: [11, 12, 1, 2, 3, 4], tags: ['文化', '冒险', '海岛度假', '夜生活'],
    flightHintHours: 22, priceLevel: 2,
    activities: [
      { id: 'jm-a1', title: '邓恩河瀑布攀登', type: 'experience', desc: '手拉手攀爬阶梯状瀑布。', durationHint: '半天' },
      { id: 'jm-a2', title: '蓝山咖啡庄园', type: 'tour', desc: '世界顶级咖啡产地之旅。', durationHint: '一天' },
    ],
    facilities: [
      { id: 'jm-f1', name: 'GoldenEye', type: 'hotel', lat: 18.40, lng: -76.95 },
      { id: 'jm-f2', name: 'Seven Mile Beach', type: 'trail', lat: 18.47, lng: -77.92 },
    ],
  },
  {
    id: 'stlucia', name: '圣卢西亚', nameLocal: 'Saint Lucia', country: '圣卢西亚',
    lat: 13.9094, lng: -60.9789, heroImage: img('saint-lucia,beach', 85),
    shortPitch: '皮通双峰，加勒比最浪漫剪影。',
    description:
      '火山岛的双子峰 Pitons 直插海面，是加勒比最具辨识度的地标，硫磺温泉与雨林让蜜月格外丰富。',
    bestSeason: [12, 1, 2, 3, 4], tags: ['蜜月', '徒步', '奢华', '海岛度假'],
    flightHintHours: 23, priceLevel: 4,
    activities: [
      { id: 'sl-a1', title: '皮通峰徒步', type: 'experience', desc: '攀登标志性的火山尖峰。', durationHint: '一天' },
      { id: 'sl-a2', title: '硫磺温泉泥浴', type: 'experience', desc: '可驱车进入的火山口温泉。', durationHint: '半天' },
    ],
    facilities: [
      { id: 'sl-f1', name: 'Jade Mountain', type: 'hotel', lat: 13.81, lng: -61.06 },
      { id: 'sl-f2', name: 'Sugar Beach 潜点', type: 'dive-site', lat: 13.83, lng: -61.07 },
    ],
  },
  {
    id: 'turkscaicos', name: '特克斯和凯科斯', nameLocal: 'Turks & Caicos', country: '特克斯和凯科斯',
    lat: 21.6940, lng: -71.7979, heroImage: img('turks-caicos,beach', 86),
    shortPitch: 'Grace Bay，世界第一海滩常客。',
    description:
      '加勒比北端的低调天堂，Grace Bay 海滩常年位居世界第一，松石绿浅海与世界级潜水墙是核心吸引力。',
    bestSeason: [11, 12, 1, 2, 3, 4, 5], tags: ['蜜月', '潜水', '奢华', '海岛度假'],
    flightHintHours: 21, priceLevel: 4,
    activities: [
      { id: 'tc-a1', title: 'Grace Bay 海滩日', type: 'experience', desc: '世界第一海滩的松石绿浅水。', durationHint: '一天' },
      { id: 'tc-a2', title: '潜水墙下潜', type: 'experience', desc: '深达千米的珊瑚峭壁。', durationHint: '半天' },
    ],
    facilities: [
      { id: 'tc-f1', name: 'Amanyara', type: 'hotel', lat: 21.91, lng: -72.30 },
      { id: 'tc-f2', name: 'Northwest Point 潜点', type: 'dive-site', lat: 21.90, lng: -72.32 },
    ],
  },
  {
    id: 'cozumel', name: '科苏梅尔', nameLocal: 'Cozumel', country: '墨西哥',
    lat: 20.4230, lng: -86.9223, heroImage: img('cozumel,mexico', 87),
    shortPitch: '玛雅外海的潜水天堂。',
    description:
      '尤卡坦半岛外海的岛屿，库斯托盛赞的珊瑚墙让它成为加勒比潜水圣地，邮轮与玛雅遗迹近在咫尺。',
    bestSeason: [11, 12, 1, 2, 3, 4, 5], tags: ['潜水', '浮潜', '亲子', '海岛度假'],
    flightHintHours: 22, priceLevel: 2,
    activities: [
      { id: 'cz-a1', title: 'Palancar 珊瑚墙', type: 'experience', desc: '漂流潜水穿越珊瑚峡谷。', durationHint: '半天' },
      { id: 'cz-a2', title: '玛雅遗址一日', type: 'tour', desc: '渡海探访图卢姆海边遗迹。', durationHint: '一天' },
    ],
    facilities: [
      { id: 'cz-f1', name: 'Presidente InterContinental', type: 'hotel', lat: 20.46, lng: -86.97 },
      { id: 'cz-f2', name: 'Palancar Reef 潜点', type: 'dive-site', lat: 20.36, lng: -87.03 },
    ],
  },
  {
    id: 'galapagos', name: '加拉帕戈斯', nameLocal: 'Galápagos', country: '厄瓜多尔',
    lat: -0.9538, lng: -90.9656, heroImage: img('galapagos,island', 88),
    shortPitch: '达尔文的实验室，与野生动物零距离。',
    description:
      '太平洋上的火山群岛，达尔文进化论的灵感来源，象龟、海鬣蜥、蓝脚鲣鸟毫不怕人，是地球上独一无二的生态秘境。',
    bestSeason: [6, 7, 8, 9, 12, 1, 2], tags: ['冒险', '潜水', '摄影', '徒步'],
    flightHintHours: 26, priceLevel: 4,
    activities: [
      { id: 'ga-a1', title: '陆龟保护区', type: 'tour', desc: '近距离观察百岁象龟。', durationHint: '半天' },
      { id: 'ga-a2', title: '与海狮共潜', type: 'experience', desc: '海鬣蜥、企鹅与海狮同游。', durationHint: '一天' },
    ],
    facilities: [
      { id: 'ga-f1', name: 'Pikaia Lodge', type: 'hotel', lat: -0.65, lng: -90.33 },
      { id: 'ga-f2', name: 'Gordon Rocks 潜点', type: 'dive-site', lat: -0.57, lng: -90.21 },
    ],
  },
  {
    id: 'keywest', name: '基韦斯特', nameLocal: 'Key West', country: '美国',
    lat: 24.5551, lng: -81.8000, heroImage: img('key-west,florida', 89),
    shortPitch: '美国最南端，跨海公路的尽头。',
    description:
      '佛罗里达礁岛群的终点，海明威故居、跨海大桥与全美最南端地标，落日庆典每晚在码头上演。',
    bestSeason: [11, 12, 1, 2, 3, 4], tags: ['文化', '海岛度假', '夜生活', '美食'],
    flightHintHours: 20, priceLevel: 3,
    activities: [
      { id: 'kw-a1', title: 'Mallory 广场落日庆典', type: 'experience', desc: '街头艺人与海上落日。', durationHint: '傍晚' },
      { id: 'kw-a2', title: '海明威故居', type: 'tour', desc: '六趾猫与作家书房。', durationHint: '半天' },
    ],
    facilities: [
      { id: 'kw-f1', name: 'Casa Marina Resort', type: 'hotel', lat: 24.55, lng: -81.78 },
      { id: 'kw-f2', name: 'Duval Street 酒吧街', type: 'bar', lat: 24.56, lng: -81.80 },
    ],
  },
  {
    id: 'bermuda', name: '百慕大', nameLocal: 'Bermuda', country: '百慕大',
    lat: 32.3078, lng: -64.7505, heroImage: img('bermuda,beach', 90),
    shortPitch: '粉色沙滩与沉船，大西洋的谜团。',
    description:
      '北大西洋的英属群岛，标志性的粉色沙滩、众多历史沉船潜点与彩色的百慕大短裤文化，离纽约仅两小时。',
    bestSeason: [5, 6, 7, 8, 9, 10], tags: ['潜水', '海岛度假', '奢华', '摄影'],
    flightHintHours: 20, priceLevel: 3,
    activities: [
      { id: 'be-a1', title: 'Horseshoe Bay', type: 'experience', desc: '马蹄湾的粉色沙滩。', durationHint: '半天' },
      { id: 'be-a2', title: '沉船潜水', type: 'experience', desc: '探访历史沉船与暗礁。', durationHint: '半天' },
    ],
    facilities: [
      { id: 'be-f1', name: 'Rosewood Bermuda', type: 'hotel', lat: 32.34, lng: -64.69 },
      { id: 'be-f2', name: 'Cristóbal Colón 沉船潜点', type: 'dive-site', lat: 32.47, lng: -64.66 },
    ],
  },
  {
    id: 'srilanka', name: '斯里兰卡', nameLocal: 'ශ්‍රී ලංකා', country: '斯里兰卡',
    lat: 7.8731, lng: 80.7718, heroImage: img('sri-lanka,beach', 91),
    shortPitch: '锡兰红茶与冲浪海岸的印度洋之泪。',
    description:
      '印度洋上的「眼泪」，高地茶园、佛教古城与南部冲浪海滩 Mirissa、Weligama 一应俱全，性价比极高。',
    bestSeason: [12, 1, 2, 3, 4], tags: ['冲浪', '文化', '预算友好', '美食'],
    flightHintHours: 7, priceLevel: 1,
    activities: [
      { id: 'sk-a1', title: 'Mirissa 观鲸', type: 'experience', desc: '出海寻找蓝鲸。', durationHint: '半天' },
      { id: 'sk-a2', title: '高地茶园小火车', type: 'tour', desc: '穿越锡兰茶园的经典铁道。', durationHint: '一天' },
    ],
    facilities: [
      { id: 'sk-f1', name: 'Cape Weligama', type: 'hotel', lat: 5.97, lng: 80.42 },
      { id: 'sk-f2', name: 'Weligama 冲浪海滩', type: 'trail', lat: 5.97, lng: 80.43 },
    ],
  },
  {
    id: 'rhodes', name: '罗德岛', nameLocal: 'Ρόδος', country: '希腊',
    lat: 36.4349, lng: 28.2176, heroImage: img('rhodes,greece', 92),
    shortPitch: '骑士团古城与蝴蝶谷的阳光之岛。',
    description:
      '多德卡尼斯群岛最大岛，世界遗产中世纪骑士团古城保存完好，蝴蝶谷与林佐斯卫城让历史与自然交织。',
    bestSeason: [5, 6, 7, 9, 10], tags: ['文化', '海岛度假', '亲子', '美食'],
    flightHintHours: 14, priceLevel: 2,
    activities: [
      { id: 'rh-a1', title: '中世纪古城', type: 'tour', desc: '骑士团石街与城墙。', durationHint: '半天' },
      { id: 'rh-a2', title: '林佐斯卫城', type: 'experience', desc: '山顶卫城俯瞰双海湾。', durationHint: '半天' },
    ],
    facilities: [
      { id: 'rh-f1', name: 'Lindos Blu', type: 'hotel', lat: 36.09, lng: 28.08 },
      { id: 'rh-f2', name: 'Anthony Quinn Bay 潜点', type: 'dive-site', lat: 36.34, lng: 28.21 },
    ],
  },
  {
    id: 'newcaledonia', name: '新喀里多尼亚', nameLocal: 'Nouvelle-Calédonie', country: '法国',
    lat: -20.9043, lng: 165.6180, heroImage: img('new-caledonia,lagoon', 93),
    shortPitch: '世界最大泻湖，法式南太平洋。',
    description:
      '南太平洋的法属群岛，拥有世界遗产级的巨大泻湖与心形红树林，法式风情与美拉尼西亚文化交融。',
    bestSeason: [9, 10, 11, 12, 1, 2, 3], tags: ['蜜月', '潜水', '奢华', '海岛度假'],
    flightHintHours: 11, priceLevel: 3,
    activities: [
      { id: 'nc-a1', title: '心形红树林观光', type: 'tour', desc: '空中俯瞰天然心形植被。', durationHint: '半天' },
      { id: 'nc-a2', title: '泻湖浮潜', type: 'experience', desc: '世界遗产泻湖与海龟。', durationHint: '一天' },
    ],
    facilities: [
      { id: 'nc-f1', name: 'Sheraton New Caledonia', type: 'hotel', lat: -22.16, lng: 166.10 },
      { id: 'nc-f2', name: 'Îlot Maître 潜点', type: 'dive-site', lat: -22.33, lng: 166.41 },
    ],
  },
  {
    id: 'nosybe', name: '诺西贝', nameLocal: 'Nosy Be', country: '马达加斯加',
    lat: -13.3167, lng: 48.2667, heroImage: img('nosy-be,madagascar', 94),
    shortPitch: '香水之岛，狐猴与鲸鲨的国度。',
    description:
      '马达加斯加西北外海的度假岛，依兰花香弥漫，周边海域可与鲸鲨同游，狐猴保护区近在咫尺，原生而野性。',
    bestSeason: [4, 5, 6, 7, 8, 9, 10, 11], tags: ['潜水', '冒险', '海岛度假', '摄影'],
    flightHintHours: 15, priceLevel: 2,
    activities: [
      { id: 'nb-a1', title: '鲸鲨同游', type: 'experience', desc: '季节性与温和的鲸鲨共泳。', durationHint: '一天' },
      { id: 'nb-a2', title: '狐猴保护区', type: 'tour', desc: '近距离观察马岛特有狐猴。', durationHint: '半天' },
    ],
    facilities: [
      { id: 'nb-f1', name: 'Tsara Komba Lodge', type: 'hotel', lat: -13.45, lng: 48.27 },
      { id: 'nb-f2', name: 'Nosy Tanikely 潜点', type: 'dive-site', lat: -13.49, lng: 48.23 },
    ],
  },
  {
    id: 'kauai', name: '考艾岛', nameLocal: 'Kauaʻi', country: '美国·夏威夷',
    lat: 22.0964, lng: -159.5261, heroImage: img('kauai,hawaii', 95),
    shortPitch: '花园之岛，纳帕利海岸的绝壁。',
    description:
      '夏威夷最古老的岛，纳帕利海岸的翡翠绝壁、威美亚峡谷与瀑布让它成为《侏罗纪公园》取景地，自然最原始。',
    bestSeason: [4, 5, 6, 9, 10], tags: ['徒步', '摄影', '冒险', '海岛度假'],
    flightHintHours: 13, priceLevel: 3,
    activities: [
      { id: 'ka-a1', title: '纳帕利海岸船游', type: 'tour', desc: '从海上仰望绿色绝壁。', durationHint: '一天' },
      { id: 'ka-a2', title: '威美亚峡谷', type: 'experience', desc: '太平洋上的大峡谷。', durationHint: '半天' },
    ],
    facilities: [
      { id: 'ka-f1', name: '1 Hotel Hanalei Bay', type: 'hotel', lat: 22.20, lng: -159.50 },
      { id: 'ka-f2', name: 'Kalalau 步道', type: 'trail', lat: 22.18, lng: -159.64 },
    ],
  },
  {
    id: 'bigisland', name: '夏威夷大岛', nameLocal: 'Hawaiʻi', country: '美国·夏威夷',
    lat: 19.5429, lng: -155.6659, heroImage: img('hawaii,volcano', 96),
    shortPitch: '活火山与黑沙滩，一岛看遍气候带。',
    description:
      '夏威夷群岛中最大、最年轻的岛，基拉韦厄活火山仍在喷发，从黑沙滩到雪山、从雨林到沙漠，气候带极其丰富。',
    bestSeason: [4, 5, 6, 9, 10], tags: ['冒险', '徒步', '潜水', '海岛度假'],
    flightHintHours: 13, priceLevel: 3,
    activities: [
      { id: 'bi-a1', title: '火山国家公园', type: 'experience', desc: '观看活火山与熔岩地貌。', durationHint: '一天' },
      { id: 'bi-a2', title: '夜潜魔鬼鱼', type: 'experience', desc: '科纳海岸与巨型魔鬼鱼夜潜。', durationHint: '夜晚' },
    ],
    facilities: [
      { id: 'bi-f1', name: 'Four Seasons Hualalai', type: 'hotel', lat: 19.83, lng: -155.99 },
      { id: 'bi-f2', name: 'Kealakekua Bay 潜点', type: 'dive-site', lat: 19.48, lng: -155.93 },
    ],
  },
  {
    id: 'gozo', name: '戈佐岛', nameLocal: 'Għawdex', country: '马耳他',
    lat: 36.0443, lng: 14.2515, heroImage: img('gozo,malta', 97),
    shortPitch: '马耳他的静谧姐妹岛，潜水秘境。',
    description:
      '马耳他群岛中更安静、田园的一座，蓝窗虽已坍塌但蓝洞潜点依旧惊艳，巨石神庙比金字塔还古老。',
    bestSeason: [5, 6, 9, 10], tags: ['潜水', '文化', '徒步', '海岛度假'],
    flightHintHours: 14, priceLevel: 2,
    activities: [
      { id: 'go-a1', title: '蓝洞潜水', type: 'experience', desc: '地中海经典洞穴潜点。', durationHint: '半天' },
      { id: 'go-a2', title: '巨石神庙', type: 'tour', desc: '比金字塔更古老的史前神庙。', durationHint: '半天' },
    ],
    facilities: [
      { id: 'go-f1', name: 'Kempinski San Lawrenz', type: 'hotel', lat: 36.05, lng: 14.20 },
      { id: 'go-f2', name: 'Blue Hole Gozo 潜点', type: 'dive-site', lat: 36.05, lng: 14.19 },
    ],
  },
  {
    id: 'gili', name: '吉利群岛', nameLocal: 'Gili Islands', country: '印度尼西亚',
    lat: -8.3500, lng: 116.0500, heroImage: img('gili,indonesia', 98),
    shortPitch: '无车小岛，海龟与水下雕塑。',
    description:
      '龙目岛外海的三座无机动车小岛，马车与单车代步，海龟点与水下雕塑群让浮潜与潜水格外惊喜，背包客最爱。',
    bestSeason: [5, 6, 7, 8, 9], tags: ['浮潜', '潜水', '预算友好', '夜生活'],
    flightHintHours: 6, priceLevel: 1,
    activities: [
      { id: 'gi-a1', title: '海龟点浮潜', type: 'experience', desc: '与绿海龟近距离同游。', durationHint: '半天' },
      { id: 'gi-a2', title: '水下雕塑潜水', type: 'experience', desc: '著名的环形人像雕塑群。', durationHint: '半天' },
    ],
    facilities: [
      { id: 'gi-f1', name: 'Gili Trawangan 海景民宿', type: 'hotel', lat: -8.35, lng: 116.04 },
      { id: 'gi-f2', name: 'Meno Wall 潜点', type: 'dive-site', lat: -8.34, lng: 116.06 },
    ],
  },
]

// ───────────────────────── 内容扩充（按标签 AI 生成的玩法 + 度假村/酒吧/餐厅）─────────────────────────
// 每个海岛在已有真实数据基础上，补充与其「标签/特征」匹配的 Tour、度假村、酒吧与餐厅。

const pick = <T,>(arr: T[], seed: number): T => arr[Math.abs(seed) % arr.length]
const hash = (s: string) => s.split('').reduce((a, c) => (a * 31 + c.charCodeAt(0)) | 0, 7)

// 按标签生成玩法 / Tour
const TAG_TOUR: Record<string, Omit<Activity, 'id'>> = {
  潜水: { title: '珊瑚礁深潜体验', type: 'experience', desc: '在持证教练带领下探访代表性潜点，与珊瑚和鱼群相遇。', durationHint: '半天' },
  浮潜: { title: '泻湖浮潜半日', type: 'experience', desc: '前往平静清澈的浅滩，与热带鱼和海龟同游。', durationHint: '半天' },
  冲浪: { title: '海滩冲浪课', type: 'experience', desc: '从基础站板学起，在适合初学者的浪点下水。', durationHint: '半天' },
  文化: { title: '老城人文漫步', type: 'tour', desc: '跟随向导穿行历史街区，听岛屿的故事与传说。', durationHint: '半天' },
  美食: { title: '在地美食寻味之旅', type: 'tour', desc: '走访市集与老字号，尝遍岛上的招牌风味。', durationHint: '半天' },
  徒步: { title: '海岸线徒步', type: 'experience', desc: '沿崖壁与海岸步道徒步，饱览全景视野。', durationHint: '一天' },
  跳岛: { title: '经典跳岛一日游', type: 'island-hopping', desc: '快艇串联周边小岛与隐秘海湾，多点浮潜停靠。', durationHint: '一天' },
  蜜月: { title: '双人日落游船', type: 'tour', desc: '私密帆船出海，香槟与落日相伴的浪漫航程。', durationHint: '傍晚' },
  夜生活: { title: '海滩酒吧之夜', type: 'experience', desc: '从日落酒吧到沙滩派对，体验岛屿的夜晚。', durationHint: '夜晚' },
  亲子: { title: '亲子浮潜与沙滩日', type: 'experience', desc: '适合全家的浅水浮潜与沙滩活动。', durationHint: '半天' },
  摄影: { title: '日出/日落机位之旅', type: 'tour', desc: '向导带你去最上镜的机位，捕捉黄金时刻。', durationHint: '半天' },
  冒险: { title: '丛林溯溪探险', type: 'experience', desc: '穿越雨林与瀑布的半日肾上腺素之旅。', durationHint: '半天' },
  奢华: { title: '私人游艇出海', type: 'tour', desc: '包船环岛，管家服务与海上午宴。', durationHint: '一天' },
  海岛度假: { title: '环岛观光', type: 'tour', desc: '环岛打卡主要海湾与观景点。', durationHint: '一天' },
  预算友好: { title: '公共交通环岛自由行', type: 'tour', desc: '用平价方式玩遍岛上经典点位。', durationHint: '一天' },
}

const RESORT_STYLE = ['泻湖水疗度假村', '悬崖海景度假村', '棕榈湾度假村', '珊瑚花园别墅', '海岸线度假村', '私享海滩度假村']
const RESTAURANT_STYLE = ['海景海鲜餐厅', '在地风味餐厅', '日落露台餐厅', '渔港料理', '崖边餐厅']
const BAR_STYLE = ['日落酒吧', '泳池酒吧', '沙滩酒吧', '屋顶酒吧']

// 玩法配图：用「海岛英文名 + 主题词」拉一张主题相关的图片（lock 固定不乱变）
const islandKw = (i: Island) =>
  (i.nameLocal.match(/[a-zA-Z]+/g)?.join('-') || 'tropical-island').toLowerCase()
const TYPE_KW: Record<string, string> = {
  tour: 'travel',
  'island-hopping': 'island',
  experience: 'beach',
}
const TAG_KW: Record<string, string> = {
  潜水: 'scuba-diving', 浮潜: 'snorkeling', 冲浪: 'surfing', 文化: 'temple',
  美食: 'seafood', 徒步: 'hiking', 跳岛: 'island', 蜜月: 'sunset',
  夜生活: 'beach-bar', 亲子: 'beach', 摄影: 'landscape', 冒险: 'waterfall',
  奢华: 'yacht', 海岛度假: 'lagoon', 预算友好: 'island',
}
const tourImg = (island: Island, themeKw: string, seedStr: string) =>
  `https://loremflickr.com/600/400/${islandKw(island)},${themeKw}/all?lock=${Math.abs(hash(seedStr)) % 9000}`

function enrichIsland(island: Island): Island {
  const h = hash(island.id)
  // 0) 给已有玩法补图（按类型主题词）
  const baseActivities = island.activities.map((a) => ({
    ...a,
    image: a.image || tourImg(island, TYPE_KW[a.type] || 'beach', a.id),
  }))

  // 1) 补 Tour：取标签里能匹配的玩法，去掉与现有重复的标题，最多补 3 条
  const existingTitles = new Set(island.activities.map((a) => a.title))
  const genTours: Activity[] = []
  island.tags.forEach((tag, i) => {
    const t = TAG_TOUR[tag]
    if (t && !existingTitles.has(t.title) && genTours.length < 3) {
      existingTitles.add(t.title)
      const id = `${island.id}-gt${i}`
      genTours.push({ ...t, id, image: tourImg(island, TAG_KW[tag] || 'island', id) })
    }
  })

  // 2) 补设施：度假村 / 餐厅 / 酒吧（围绕岛屿坐标轻微散布）
  const off = (n: number) => (((hash(island.id + n) % 100) / 100) - 0.5) * 0.12
  const hasBar = island.facilities.some((f) => f.type === 'bar')
  const extraFacilities: Facility[] = [
    { id: `${island.id}-rs1`, name: `${island.name} · ${pick(RESORT_STYLE, h)}`, type: 'resort', lat: island.lat + off(1), lng: island.lng + off(2) },
    { id: `${island.id}-rs2`, name: `${island.name} · ${pick(RESORT_STYLE, h + 3)}`, type: 'resort', lat: island.lat + off(3), lng: island.lng + off(4) },
    { id: `${island.id}-re1`, name: `${island.name} ${pick(RESTAURANT_STYLE, h)}`, type: 'restaurant', lat: island.lat + off(5), lng: island.lng + off(6) },
  ]
  if (!hasBar) {
    extraFacilities.push({ id: `${island.id}-ba1`, name: `${island.name} ${pick(BAR_STYLE, h)}`, type: 'bar', lat: island.lat + off(7), lng: island.lng + off(8) })
  }

  return {
    ...island,
    activities: [...baseActivities, ...genTours],
    facilities: [...island.facilities, ...extraFacilities],
  }
}

export const ISLANDS: Island[] = BASE_ISLANDS.map(enrichIsland)
