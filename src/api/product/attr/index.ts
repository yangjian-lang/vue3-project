import request from "@/api/request"
import type {
  CategoryResponseData,
  AttrResponseData,
  AttrDataObj,
} from "./type"

enum API {
  C1_URL = "/admin/product/getCategory1", //  一级分类接口
  C2_URL = "/admin/product/getCategory2/", //  二级分类接口
  C3_URL = "/admin/product/getCategory3/", //  三级分类接口
  ATTR_URL = "/admin/product/attrInfoList/",
  ADDORUPDATEATTR_URL = "/admin/product/saveAttrInfo", // 新增或修改
  DELETE_URL = "/admin/product/deleteAttr/",
}

const reqC1 = () => {
  return request<any, CategoryResponseData>({
    method: "get",
    url: API.C1_URL,
  })
}
const reqC2 = (category1Id: number | string) => {
  return request<any, CategoryResponseData>({
    method: "get",
    url: API.C2_URL + category1Id,
  })
}
const reqC3 = (category2Id: number | string) => {
  return request<any, CategoryResponseData>({
    method: "get",
    url: API.C3_URL + category2Id,
  })
}

const reqAttr = (
  Id1: number | string,
  Id2: number | string,
  Id3: number | string,
) => {
  return request<any, AttrResponseData>({
    method: "get",
    url: API.ATTR_URL + `${Id1}/${Id2}/${Id3}`,
  })
}

const reqAddOrUpdateAttr = (data: AttrDataObj) => {
  return request<any, any>({
    method: "post",
    url: API.ADDORUPDATEATTR_URL,
    data,
  })
}

const reqRemoveAttr = (attrId: number) => {
  return request({
    method: "delete",
    url: API.DELETE_URL + attrId,
  })
}

export { reqC1, reqC2, reqC3, reqAttr, reqAddOrUpdateAttr, reqRemoveAttr }
