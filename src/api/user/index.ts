// 统一管理项目用户相关的接口
import request from "@/api/request"
import type {
  LoginFormData,
  loginResponseData,
  userInfoResponseData,
  userLogoutResponseData,
} from "./type"

enum API {
  LOGIN_URL = "/admin/acl/index/login",
  USERINFO_URL = "/admin/acl/index/info",
  LOGOUT_URL = "/admin/acl/index/logout",
}

// 登录
const reqLogin = (data: LoginFormData) => {
  // 默认的：泛型第一个是参数类型，第二个是约束返回数据类型
  return request<any, loginResponseData>({
    method: "post",
    url: API.LOGIN_URL,
    data,
  })
}

// 获取用户信息
const reqUserInfo = () => {
  return request<any, userInfoResponseData>({
    method: "get",
    url: API.USERINFO_URL,
  })
}

// 退出登录
const reqLogout = () => {
  return request<any, userLogoutResponseData>({
    method: "post",
    url: API.LOGOUT_URL,
  })
}

export { reqLogin, reqUserInfo, reqLogout }
