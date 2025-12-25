import request from "@/api/request"
import { MenuParams, PermisstionResponseData } from "./type"

enum API {
  // 全部菜单与按钮表示数据
  ALLPERMISSION_URL = "/admin/acl/permission",
  // 给某一级菜单新增一个子菜单
  ADDMENU_URL = "/admin/acl/permission/save",
  // 更新某一个已有的菜单
  UPDATE_URL = "/admin/acl/permission/update",
  // 删除已有菜单
  DELETEMENU_URL = "/admin/acl/permission/remove/",
}

export const reqAllPermission = () => {
  return request<any, PermisstionResponseData>({
    method: "get",
    url: API.ALLPERMISSION_URL,
  })
}
export const reqAllOrUpdateMenu = (data: MenuParams) => {
  if (data.id) {
    return request({
      method: "put",
      url: API.UPDATE_URL,
      data,
    })
  } else {
    return request({
      method: "post",
      url: API.ADDMENU_URL,
      data,
    })
  }
}
export const reqDeleteMenu = (id: number) => {
  return request({
    method: "delete",
    url: API.DELETEMENU_URL + id,
  })
}
