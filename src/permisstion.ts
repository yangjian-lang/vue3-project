// 路由鉴权文件
// 就是某个路由什么条件下可以访问，什么条件下不能访问

import router from "@/router/index"
import * as nprogress from "nprogress"
import "nprogress/nprogress.css"
import useUserStore from "@/store/modules/user"
import pinia from "@/store/index"

let userStore = useUserStore(pinia)

router.beforeEach(async (to, _from, next) => {
  nprogress.start()
  // 有无token，表示是否登录
  let token = userStore.token
  let username = userStore.username

  if (token) {
    // 登录成功，想去登录界面，是不行的
    if (to.path == "/login") {
      next({ path: "/" })
    } else {
      // 去其余界面，注意用户信息的获取问题
      // 若刷新的话，仓库里面的数据会变成空数据
      if (username) {
        // 若有用户信息就放行
        next()
      } else {
        // 否则发请求，拿到用户信息再放行
        try {
          // 确保成功获取到了用户信息，再放行
          await userStore.userInfo()
          /**
           * 刷新的时候为异步路由，有可能获取到用户信息，
           * 异步路由还没有加载完毕，造成空白效果
           *  */
          next({ ...to })
        } catch (error) {
          // token过期了
          // 人为清除了本地储存中的token
          // 退出登录--->清空用户数据--->回到登录界面
          await userStore.userLogout()
          next({ path: "/login", query: { redirect: to.path } })
        }
      }
    }
  } else {
    // 未登录,想去登录界面，就放行
    if (to.path == "/login") {
      next()
    } else {
      // 想去别的界面,就不行，还要记录去哪个界面
      next({ path: "/login", query: { redirect: to.path } })
    }
  }
})

router.afterEach(async (to: any, _from) => {
  document.title = to.meta.title
  nprogress.done()
})

// 全部路由组件：登录|404|任意路由|首页|数据大屏|权限管理（3子路由）|商品管理（4个）
// 未登录：可访问login，其余6个不可访问
// 登录：不可访问login，其余可访问
