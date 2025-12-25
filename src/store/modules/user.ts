import { defineStore } from "pinia"
// 引入类型
import type {
  LoginFormData,
  loginResponseData,
  userInfoResponseData,
  userLogoutResponseData,
} from "@/api/user/type"
import { UserState } from "./types/type"
import { reqLogin, reqUserInfo, reqLogout } from "@/api/user"
import { SET_TOKEN, GET_TOKEN, REMOVE_TOKEN } from "@/utils/token"
// 引入路由（常量路由,异步路由，任意路由）
import { constantRoute, asnycRoute, anyRoute } from "@/router/routes"
// 使用router中的方法，用于动态添加路由
import router from "@/router"
// 引入深拷贝方法，由于lodash里面都是js文件，并没有暴露ts类型，所以要忽略类型
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import cloneDeep from "lodash/cloneDeep"

// 用于过滤当前需要展示的异步路由
function fillterAsnycRoute(asnycRoute: any, routes: any) {
  console.log("路由过滤：", asnycRoute, routes)

  return asnycRoute.filter((item: any) => {
    if (routes.includes(item.name)) {
      if (item.children && item.children.length > 0) {
        item.children = fillterAsnycRoute(item.children, routes)
      }
      return true
    }
  })
}

const useUserStore = defineStore("User", {
  state: (): UserState => {
    return {
      token: GET_TOKEN("TOKEN"), // 刷新后不丢失 token
      menuRoutes: constantRoute, // 仓库储存生成菜单需要的数组（路由）
      username: "", // 用户名
      avatar: "", // 头像
      buttons: [], //   存储当前用户是否包含某一个按钮
    }
  },
  actions: {
    async userLogin(data: LoginFormData) {
      const result: loginResponseData = await reqLogin(data)
      console.log("用户登录：", result)

      if (result.code === 200) {
        // 储存token
        // 由于pinia|vuex储存数据并非持久化，所以用本地储存
        this.token = result.data as string
        SET_TOKEN(result.data as string)
        return "ok"
      } else {
        return Promise.reject(new Error(result.data))
      }
    },
    // 获取用户信息
    async userInfo() {
      const result: userInfoResponseData = await reqUserInfo()
      console.log("用户信息: ", result)

      if (result.code == 200) {
        this.username = result.data.name
        this.avatar = result.data.avatar
        this.buttons = result.data.buttons

        // 计算当前用户需要展示的异步路由
        const userAsnycRoute = fillterAsnycRoute(
          cloneDeep(asnycRoute),
          result.data.routes,
        )
        // 菜单的数据
        this.menuRoutes = [...constantRoute, ...userAsnycRoute, anyRoute]
        // 动态追加异步路由、任意路由
        ;[...userAsnycRoute, anyRoute].forEach((route: any) => {
          router.addRoute(route)
        })

        return "ok"
      } else {
        return Promise.reject(new Error(result.message))
      }
    },
    // 退出登录
    async userLogout() {
      const result: userLogoutResponseData = await reqLogout()
      if (result.code == 200) {
        REMOVE_TOKEN("TOKEN")
        this.username = ""
        this.avatar = ""
        this.token = ""
        return "ok"
      } else {
        return Promise.reject(new Error("用户退出登录失败"))
      }
    },
  },
  getters: {},
})

export default useUserStore
