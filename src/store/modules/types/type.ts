// 引入路由对象配置类型
import type { RouteRecordRaw } from "vue-router"
import type { CategoryObj } from "@/api/product/attr/type"

// 定义小仓库state类型
export interface UserState {
  token: string | null
  menuRoutes: RouteRecordRaw[]
  username: string
  avatar: any
  buttons: string[]
}

// 定义分类仓库state类型
export interface CategoryState {
  c1Arr: CategoryObj[]
  c2Arr: CategoryObj[]
  c3Arr: CategoryObj[]
  c1Id: string | number
  c2Id: string | number
  c3Id: string | number
}
