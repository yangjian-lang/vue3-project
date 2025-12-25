import request from "@/api/request"
import type {
  SpuData,
  HasSaleAttrResponseData,
  HasSpuResponseData,
  AllTradeMark,
  SpuHasImg,
  SaleAttrResponseData,
  SkuData,
  SkuInfoData,
} from "./type"

enum API {
  // 获取已有spu数据
  HASSPU_URL = "/admin/product/",
  // 获取全部品牌数据
  ALLTRADEMARK_URL = "/admin/product/baseTrademark/getTrademarkList",
  // 某个spu商品下全部图片
  IMAGE_URL = "/admin/product/spuImageList/",
  // 某个spu下全部销售属性
  SPUHASSALEATTR = "/admin/product/spuSaleAttrList/",
  // 整个项目全部的销售属性
  ALLSALEATTR_URL = "/admin/product/baseSaleAttrList",
  // 添加spu
  ADDSPU_URL = "/admin/product/saveSpuInfo",
  // 更新spu
  UPDATESPU_URL = "/admin/product/updateSpuInfo",
  // 追加一个新增的sku地址
  ADDSKU_URL = "/admin/product/saveSkuInfo",
  // 查看某一个已有的SPU下全部售卖的商品
  SKUINFO_URL = "/admin/product/findBySpuId/",
  // 删除spu
  REMOVESPU_URL = "/admin/product/deleteSpu/",
}

const reqHasSpu = (
  page: number,
  limit: number,
  category3Id: number | string,
) => {
  return request<any, HasSpuResponseData>({
    method: "get",
    url: API.HASSPU_URL + `${page}/${limit}?category3Id=${category3Id}`,
  })
}
const reqAllTradeMark = () => {
  return request<any, AllTradeMark>({
    method: "get",
    url: API.ALLTRADEMARK_URL,
  })
}
const reqSpuImageList = (spuId: number | string) => {
  return request<any, SpuHasImg>({
    method: "get",
    url: API.IMAGE_URL + spuId,
  })
}
// 某个spu上有多少销售属性
const reqSpuHasSaleAttr = (spuId: number | string) => {
  return request<any, SaleAttrResponseData>({
    method: "get",
    url: API.SPUHASSALEATTR + spuId,
  })
}
// 全部销售属性
const reqAllSaleAttr = () => {
  return request<any, HasSaleAttrResponseData>({
    method: "get",
    url: API.ALLSALEATTR_URL,
  })
}
// 新增|更新spu
// data:为 新增spu|已有spu
const reqAddOrUpdateSpu = (data: SpuData) => {
  // 有id就是更新
  if (data.id) {
    return request<any, any>({
      method: "post",
      url: API.UPDATESPU_URL,
      data,
    })
  } else {
    return request<any, any>({
      method: "post",
      url: API.ADDSPU_URL,
      data,
    })
  }
}
// 添加SKU
const reqAddSku = (data: any) => {
  return request<any, SkuData>({
    method: "post",
    url: API.ADDSKU_URL,
    data,
  })
}
// 获取SKU数据
const reqSkuList = (spuId: number | string) => {
  return request<any, SkuInfoData>({
    method: "get",
    url: API.SKUINFO_URL + spuId,
  })
}
// 删除spu
const reqRemoveSpu = (spuid: number | string) => {
  return request({
    method: "delete",
    url: API.REMOVESPU_URL + spuid,
  })
}

export {
  reqRemoveSpu,
  reqSkuList,
  reqAddSku,
  reqHasSpu,
  reqAllTradeMark,
  reqSpuImageList,
  reqSpuHasSaleAttr,
  reqAllSaleAttr,
  reqAddOrUpdateSpu,
}
