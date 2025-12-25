import request from "@/api/request"
import { RoleResponseData, RoleData, MenuResponseData } from "./type"

enum API {
  // 获取全部职位接口
  ALLROLE_URL = "/admin/acl/role/",
  // 新增岗位
  ADDROLE_URL = "/admin/acl/role/save",
  // 更新已有职位
  UPDATEROLE_URL = "/admin/acl/role/update",
  // 获取全部菜单与按钮数据
  ALLPERMISSTION = "/admin/acl/permission/toAssign/",
  // 给相应职位分配权限
  SETPERMISTION_URL = "/admin/acl/permission/doAssign/?",
  // 删除已有职位
  REMOVEROLE_URL = "/admin/acl/role/remove/",
}

export const reqAllRoleList = (
  page: number,
  limit: number,
  roleName: string,
) => {
  return request<any, RoleResponseData>({
    method: "get",
    url: API.ALLROLE_URL + `${page}/${limit}?roleName=${roleName}`,
  })
}
export const reqAddOrUpdateRole = (data: RoleData) => {
  if (data.id) {
    return request({
      method: "put",
      url: API.UPDATEROLE_URL,
      data,
    })
  } else {
    return request({
      method: "post",
      url: API.ADDROLE_URL,
      data,
    })
  }
}
export const reqAllMenuList = (roleId: number) => {
  return request<any, MenuResponseData>({
    method: "get",
    url: API.ALLPERMISSTION + roleId,
  })
}
export const reqSetPermisstion = (roleId: number, permissionId: number[]) => {
  return request({
    method: "post",
    url:
      API.SETPERMISTION_URL + `roleId=${roleId}&permissionId=${permissionId}`,
  })
}
export const reqRemoveRole = (roleId: number) => {
  return request({
    method: "delete",
    url: API.REMOVEROLE_URL + roleId,
  })
}
