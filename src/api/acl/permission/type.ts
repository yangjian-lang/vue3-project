export interface ResponseData {
  code: number
  message: string
  ok: boolean
}

// 菜单数据与按钮数据类型
export interface Permisstion {
  id?: number
  createTime: string
  updateTime: string
  pid: number
  name: string
  code: string
  toCode: string
  type: number
  status: null
  level: number
  children?: PermisstionList
  select: boolean
}
export type PermisstionList = Permisstion[]
// 菜单接口返回数据类型
export interface PermisstionResponseData extends ResponseData {
  data: PermisstionList
}

// 添加与修改菜单携带参数的ts类型
export interface MenuParams {
  id?: number
  code: string // 权限数值
  level: number // 几级菜单
  name: string // 菜单名字
  pid: number // 菜单id
}
