export interface ResponseData {
  code: number
  message: string
  ok: boolean
}

// 一个账户信息类型
export interface User {
  id?: 42469
  createTime?: string
  updateTime?: string
  username: string
  password: string
  name: string
  phone?: null
  roleName?: string
}
// 数组包含全部的用户信息
export type Records = User[]
// 获取全部用户信息接口返回数据类型
export interface UserResponseData extends ResponseData {
  data: {
    records: Records
    total: number
    size: number
    current: number
    pages: number
  }
}

// 一个职位类型
export interface RoleData {
  id?: number
  createTime?: string
  updateTime?: string
  roleName: string
  remark: null
}
// 全部职位列表
export type AllRole = RoleData[]
// 获取全部职位接口返回类型
export interface AllRoleResponseData extends ResponseData {
  data: {
    assignRoles: AllRole
    allRolesList: AllRole
  }
}

// 给用户分配职位接口携带参数类型
export interface SetRoleData {
  roleIdList: number[]
  userId: number
}
