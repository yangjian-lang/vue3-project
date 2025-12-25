//  全部接口返回的数据类型
export interface ResponseData {
  code: number
  message: string
  ok: boolean
}

// SPU数据的ts类型
export interface SpuData {
  id?: number
  spuName: string
  description: string
  spuImageList: null | SpuImg[]
  category3Id: string | number
  tmId: number
  spuSaleAttrList: null | SaleAttr[]
  spuPosterList?: null
}
// 数组：元素都是已有SPU数据类型
export type Records = SpuData[]
// 获取已有SPU接口返回的数据类型
export interface HasSpuResponseData extends ResponseData {
  data: {
    records: Records
    total: number
    size: number
    current: number
    searchCount: boolean
    pages: number
  }
}

// 品牌数据TS类型
export interface Trademark {
  id: number
  tmName: string
  logoUrl: string
}

// 品牌接口返回数据类型
export interface AllTradeMark extends ResponseData {
  data: Trademark[]
}
// 商品图片类型
export interface SpuImg {
  id?: number
  spuId?: number
  imgName?: string
  imgUrl?: string
  name?: string
  url?: string
}
// spu照片数据类型
export interface SpuHasImg extends ResponseData {
  data: SpuImg[]
}

// 销售属性值对象类型
export interface SaleAttrValue {
  id?: number
  spuId?: number
  baseSaleAttrId: number | string
  saleAttrValueName: string
  saleAttrName?: string
  isChecked?: string
}
// 已有销售属性值数组类型
export type SpuSaleAttrValueList = SaleAttrValue[]
// 销售属性对象类型
export interface SaleAttr {
  id?: number
  createTime?: null
  updateTime?: null
  spuId?: number
  baseSaleAttrId: number | string
  saleAttrName: string
  spuSaleAttrValueList: SpuSaleAttrValueList
  flag?: boolean
  saleAttrValue?: string
}
// spu销售属性接口返回数据类型
export interface SaleAttrResponseData extends ResponseData {
  data: SaleAttr[]
}

// 全部spu返回数据类型
export interface HasSaleAttr {
  id: number
  name: string
}
export interface HasSaleAttrResponseData extends ResponseData {
  data: HasSaleAttr[]
}

export interface Attr {
  attrId: number | string
  valueId: number | string
}
export interface saleArr {
  saleAttrValueId: number | string
  saleAttrId: number | string
}
// 点击添加sku时服务器返回的类型
export interface SkuData {
  category3Id: number | string
  spuId: number | string
  tmId: number | string
  skuName: number | string
  price: number | string
  weight: number | string
  skuDesc: number | string
  skuAttrValueList: []
  skuSaleAttrValueList: []
  skuDefaultImg: string
}

// SKU数据接口类型
export interface SkuInfoData extends ResponseData {
  data: SkuData[]
}
