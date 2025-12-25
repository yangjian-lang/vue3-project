export interface ResponseData {
  code: number
  message: string
  ok: boolean
}

// 已有品牌数据类型
export interface Trademark {
  // id：若是新加一个品牌，后端数据库会自动生成一个id
  id?: number
  tmName: string
  logoUrl: string
}

// 包含全部品牌数据类型
export type Records = Trademark[]

// 获取已有全部品牌数据类型
export interface TrademarkResponseData extends ResponseData {
  data: {
    records: Records
    total: number
    size: number
    current: number
    orders: any[]
    optimizeCountSql: boolean
    hitCount: boolean
    countId: null
    maxLimit: null
    searchCount: boolean
    pages: number
  }
}
