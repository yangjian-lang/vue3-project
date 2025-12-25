export interface ResponseData {
  code: number
  message: string
  ok: boolean
}

// SKU对象类型
export interface Attr {
  attrId: number | string
  valueId: number | string
  valueName?: string
}
export interface saleArr {
  saleAttrValueId: number | string
  saleAttrId: number | string
  saleAttrValueName?: string
}
export interface SkuData {
  category3Id?: number | string
  spuId?: number | string
  tmId?: number | string
  skuName?: number | string
  price?: number | string
  weight?: number | string
  skuDesc?: number | string
  skuAttrValueList?: Attr[]
  skuSaleAttrValueList?: saleArr[]
  skuDefaultImg?: string
  isSale?: number
  id?: number
}
// SKU接口返回数据类型
export interface SkuResponseData extends ResponseData {
  data: {
    records: SkuData[]
    total: number
    size: number
    current: number
    orders: []
    optimizeCountSql: boolean
    hitCount: boolean
    countId: null
    maxLimit: null
    searchCount: boolean
    pages: number
  }
}
// SKU商品详情类型
export interface SkuInfoData extends ResponseData {
  data: SkuData
}
