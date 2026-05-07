export const GAME_ITEMS = [
  { id: 1,  name: '換洗衣物',                       forbidden: false },
  { id: 2,  name: '充電線（USB-C）',                forbidden: false },
  { id: 3,  name: '有線耳機',                       forbidden: false },
  { id: 4,  name: '洗髮精（300ml，已密封）',         forbidden: false },
  { id: 5,  name: '保養品套組（乳液、面霜）',        forbidden: false },
  { id: 6,  name: '雨傘',                           forbidden: false },
  { id: 7,  name: '運動鞋',                         forbidden: false },
  { id: 8,  name: '剪刀（刀刃 8cm）',               forbidden: false },
  { id: 9,  name: '紅酒（1 瓶，酒精濃度 13%）',     forbidden: false },
  { id: 10, name: '牙膏',                           forbidden: false },
  { id: 11, name: '無電池底片相機',                 forbidden: false },
  { id: 12, name: '感冒藥、處方藥',                 forbidden: false },
  { id: 13, name: '頸枕',                           forbidden: false },
  { id: 14, name: '書本、筆記本',                   forbidden: false },
  { id: 15, name: '電腦鍵盤',                       forbidden: false },
  {
    id: 16,
    name: '行動電源（20000mAh）',
    forbidden: true,
    reason:
      '鋰電池容量超過 100Wh，禁止置於托運行李。須放入隨身行李並向航空公司申報。',
  },
  {
    id: 17,
    name: '打火機（1 個）',
    forbidden: true,
    reason:
      '托運行李完全禁止攜帶打火機，僅允許隨身攜帶 1 個已使用燃料的打火機。',
  },
  {
    id: 18,
    name: '電子煙',
    forbidden: true,
    reason:
      '電子煙含鋰電池，屬危險品，不可置於托運行李，須隨身攜帶並不得在機上使用。',
  },
  {
    id: 19,
    name: '75% 酒精消毒噴霧（500ml）',
    forbidden: true,
    reason:
      '酒精濃度超過 70% 屬易燃危險液體，依 IATA 規定禁止以任何形式托運或帶上飛機。',
  },
  {
    id: 20,
    name: '自行車打氣用氮氣罐',
    forbidden: true,
    reason:
      '屬高壓壓縮氣體，依 IATA 危險品規定，乘客不得以任何方式托運或隨身攜帶。',
  },
]
