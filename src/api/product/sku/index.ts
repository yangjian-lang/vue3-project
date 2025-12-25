import request from "@/api/request"
import { SkuInfoData, SkuResponseData } from "./type"

enum API {
  // 获取已有商品数据
  SKU_URL = "/admin/product/list/",
  // 商品上架
  SALE_URL = "/admin/product/onSale/",
  // 商品下架
  CANCELSALE_URL = "/admin/product/cancelSale/{skuId}",
  // 通过id获取商品详情信息
  SKUINFO_URL = "/admin/product/getSkuInfo/",
  // 删除sku
  DELETESKU_URL = "/admin/product/deleteSku/",
}

const reqSkuList = (page: number, limit: number) => {
  return request<any, SkuResponseData>({
    method: "get",
    url: API.SKU_URL + `${page}/${limit}`,
  })
}
const reqSaleSku = (skuId: number) => {
  return request<any, any>({
    method: "get",
    url: API.SALE_URL + skuId,
  })
}
const reqCancelSale = (skuId: number) => {
  return request({
    method: "get",
    url: API.CANCELSALE_URL + skuId,
  })
}
const reqSkuInfo = (skuId: number) => {
  return request<any, SkuInfoData>({
    method: "get",
    url: API.SKUINFO_URL + skuId,
  })
}
const reqRemoveSku = (skuId: number) => {
  return request({
    method: "delete",
    url: API.DELETESKU_URL + skuId,
  })
}

export { reqRemoveSku, reqSkuInfo, reqCancelSale, reqSaleSku, reqSkuList }
