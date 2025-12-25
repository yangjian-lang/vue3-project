// 定义用户相关接口ts类型

export interface LoginFormData {
  username: string
  password: string
}

// 定义全部接口返回数据ts类型
export interface ResponseData {
  code: number
  message: string
  ok: boolean
}

// 登录接口返回数据类型
export interface loginResponseData extends ResponseData {
  data: string
}

// 获取用户信息返回数据类型
export interface userInfoResponseData extends ResponseData {
  data: {
    routes: string[]
    buttons: string[]
    roles: string[]
    name: string
    avatar: string
  }
}

// 退出登录返回数据类型
export interface userLogoutResponseData extends ResponseData {
  data: any
}
