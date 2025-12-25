// 品牌管理接口

import request from "@/api/request"
import { TrademarkResponseData, Trademark } from "./type"

enum API {
  TRADEMARK_URL = "/admin/product/baseTrademark/",
  ADDTRADEMARK_URL = "/admin/product/baseTrademark/save",
  UPDATETRADEMARK_URL = "/admin/product/baseTrademark/update",
  DELETE_URL = "/admin/product/baseTrademark/remove/",
}

// 获取已有品牌接口方法
const reqHasTrademark = (page: number, limit: number) => {
  return request<any, TrademarkResponseData>({
    method: "get",
    url: API.TRADEMARK_URL + `${page}/${limit}`,
  })
}
// 添加与修改已有品牌接口方法
const reqAddOrUpdateTrademark = (data: Trademark) => {
  // 数据有id，表修改已有品牌数据
  if (!data.id) {
    return request<any, any>({
      method: "post",
      url: API.ADDTRADEMARK_URL,
      data,
    })
  } else {
    return request<any, any>({
      method: "put",
      url: API.UPDATETRADEMARK_URL,
      data,
    })
  }
}
// 删除品牌
const reqDeleteTrademark = (id: number) => {
  return request<any, any>({
    method: "delete",
    url: API.DELETE_URL + id,
  })
}
export { reqHasTrademark, reqAddOrUpdateTrademark, reqDeleteTrademark }
