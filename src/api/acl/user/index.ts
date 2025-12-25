import request from "@/api/request"
import {
  AllRoleResponseData,
  SetRoleData,
  User,
  UserResponseData,
} from "./type"

enum API {
  // 获取全部已有账户信息
  ALLUSER_URL = "/admin/acl/user/",
  // 添加用户
  ADDUSER_URL = "/admin/acl/user/save",
  // 更新用户
  UPDATEUSRE_URL = "/admin/acl/user/update",
  // 获取全部职位和当前拥有职位信息
  ALLROLE_URL = "/admin/acl/user/toAssign/",
  // 给已有用户分配角色接口
  SETROLE_URL = "/admin/acl/user/doAssignRole",
  //删除一个用户
  DELETEUSER_URL = "/admin/acl/user/remove/",
  // 批量删除用户
  DELETEALLUSER_URL = "/admin/acl/user/batchRemove",
}

export const reqUserInfo = (page: number, limit: number, username: string) => {
  return request<any, UserResponseData>({
    method: "get",
    url: API.ALLUSER_URL + `${page}/${limit}?username=${username}`,
  })
}
// 添加|更新用户
export const reqAddOrUpdateUser = (data: User) => {
  if (data.id) {
    return request({
      method: "put",
      url: API.ADDUSER_URL,
      data,
    })
  } else {
    return request({
      method: "put",
      url: API.UPDATEUSRE_URL,
      data,
    })
  }
}
export const reqAllRole = (userId: number) => {
  return request<any, AllRoleResponseData>({
    method: "get",
    url: API.ALLROLE_URL + userId,
  })
}
export const reqSetUserRole = (data: SetRoleData) => {
  return request({
    method: "post",
    url: API.SETROLE_URL,
    data,
  })
}
export const reqRemoveUser = (userId: number) => {
  return request({
    method: "delete",
    url: API.DELETEUSER_URL + userId,
  })
}
export const reqSelectUser = (idList: number[]) => {
  return request({
    method: "delete",
    url: API.DELETEALLUSER_URL,
    data: idList,
  })
}
