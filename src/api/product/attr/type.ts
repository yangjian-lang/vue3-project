export interface CategoryObj {
  // 返回的是number，仓库定义的是string
  id: number | string
  name: string
  category1Id?: number
  category2Id?: number
}
export interface ResponseData {
  code: number
  message: string
  ok: boolean
}
// 相应的分类接口返回数据的类型
export interface CategoryResponseData extends ResponseData {
  data: CategoryObj[]
}

// 属性值对象的ts类型
export interface attrValueListObj {
  id?: number
  valueName: string
  attrId?: number
  flag?: boolean
}
export interface AttrDataObj {
  id?: number
  attrName: string
  categoryId: number | string
  categoryLevel: number
  attrValueList: attrValueListObj[]
}

export interface AttrResponseData extends ResponseData {
  data: AttrDataObj[]
}
