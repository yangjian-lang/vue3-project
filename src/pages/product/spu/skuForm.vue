<template>
  <el-form label-width="80px">
    <el-form-item label="SUK名称">
      <el-input v-model="skuParams.skuName" placeholder="SUK名称"></el-input>
    </el-form-item>
    <el-form-item label="SUK价格">
      <el-input
        v-model.number="skuParams.price"
        placeholder="价格（元）"
        type="number"
      ></el-input>
    </el-form-item>
    <el-form-item label="SUK重量">
      <el-input
        v-model="skuParams.weight"
        placeholder="重量（g）"
        type="number"
      ></el-input>
    </el-form-item>
    <el-form-item label="SUK描述">
      <el-input
        v-model="skuParams.skuDesc"
        placeholder="描述"
        type="textarea"
      ></el-input>
    </el-form-item>
    <el-form-item label="平台属性">
      <el-form :inline="true">
        <el-form-item
          v-for="(item, index) in attrArr"
          :label="item.attrName"
          :key="item.id"
          style="margin: 0px 10px"
        >
          <el-select v-model="item.attrIdAndValueId" class="SelectWidth">
            <el-option
              :value="`${item.id}:${attrValue.id}`"
              v-for="(attrValue, index) in item.attrValueList"
              :key="attrValue.id"
              :label="attrValue.valueName"
            ></el-option>
          </el-select>
        </el-form-item>
      </el-form>
    </el-form-item>
    <el-form-item label="销售属性">
      <el-form :inline="true">
        <el-form-item
          v-for="(item, index) in saleArr"
          :key="item.id"
          :label="item.saleAttrName"
        >
          <el-select v-model="item.saleIdAndValueId">
            <el-option
              :value="`${item.id}:${saleAttrValue.id}`"
              v-for="(saleAttrValue, index) in item.spuSaleAttrValueList"
              :key="saleAttrValue.id"
              :label="saleAttrValue.saleAttrValueName"
            ></el-option>
          </el-select>
        </el-form-item>
      </el-form>
    </el-form-item>
    <el-form-item label="图片名称">
      <el-table border :data="imgArr" ref="table">
        <el-table-column
          type="selection"
          width="80px"
          align="center"
        ></el-table-column>
        <el-table-column label="图片">
          <template #="{ row, $index }">
            <img :src="row.imgUrl" style="width: 100px; height: 100px" />
          </template>
        </el-table-column>
        <el-table-column label="名称" prop="imgName"></el-table-column>
        <el-table-column label="操作">
          <template #="{ row, $index }">
            <el-button @click="handler(row)" type="">设置默认</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-form-item>
    <el-form-item>
      <el-button type="primary" @click="save">保存</el-button>
      <el-button type="primary" @click="$emit('changeScene', 0)">
        取消
      </el-button>
    </el-form-item>
  </el-form>
</template>

<script setup lang="ts">
import { ref, reactive } from "vue"
import { reqAttr } from "@/api/product/attr"
import { AttrResponseData } from "@/api/product/attr/type"
import {
  reqSpuImageList,
  reqSpuHasSaleAttr,
  reqAddSku,
} from "@/api/product/spu"
import type {
  SaleAttrResponseData,
  SkuData,
  SpuData,
  SpuHasImg,
} from "@/api/product/spu/type"
import { ElMessage } from "element-plus"

let $emit = defineEmits(["changeScene"])

let attrArr = ref<any>([]) // 平台属性
let saleArr = ref<any>([]) // 销售属性
let imgArr = ref<any>([]) // 照片数据
let table = ref() // 获取table组件实例
// sku参数
let skuParams = reactive<SkuData>({
  // 父组件传过来的数据
  category3Id: "",
  spuId: "",
  tmId: "",
  // v-model收集
  skuName: "",
  price: "",
  weight: "",
  skuDesc: "",
  skuAttrValueList: [],
  skuSaleAttrValueList: [],
  skuDefaultImg: "",
})

const initSkuData = async (
  c1Id: number | string,
  c2Id: number | string,
  row: SpuData,
) => {
  skuParams.category3Id = row.category3Id
  skuParams.spuId = row.id!
  skuParams.tmId = row.tmId
  // 平台属性
  let result: AttrResponseData = await reqAttr(c1Id, c2Id, row.category3Id)
  // 照片
  let result2: SpuHasImg = await reqSpuImageList(row.id!)
  // 销售属性
  let result3: SaleAttrResponseData = await reqSpuHasSaleAttr(row.id!)
  attrArr.value = result.data
  saleArr.value = result3.data
  imgArr.value = result2.data
}
// 设置默认图片
const handler = (row: any) => {
  // 点击时，全部图片的复选框不勾选
  imgArr.value.forEach((element: any) => {
    table.value.toggleRowSelection(element, false)
  })
  // 勾选选中的复选框
  table.value.toggleRowSelection(row, true)
  skuParams.skuDefaultImg = row.imgUrl
}
// 保存
const save = async () => {
  // 整理平台属性
  skuParams.skuAttrValueList = attrArr.value.reduce((prev: any, next: any) => {
    if (next.attrIdAndValueId) {
      let [attrId, valueId] = next.attrIdAndValueId.split(":")
      prev.push({ attrId, valueId })
    }
    return prev
  }, [])
  // 整理销售属性
  skuParams.skuSaleAttrValueList = saleArr.value.reduce(
    (prev: any, next: any) => {
      if (next.saleIdAndValueId) {
        let [saleAttrValueId, saleAttrId] = next.saleIdAndValueId.split(":")
        prev.push({ saleAttrValueId, saleAttrId })
      }
      return prev
    },
    [],
  )

  let result: any = await reqAddSku(skuParams)
  if (result.code == 200) {
    ElMessage({
      type: "success",
      message: "添加SKU成功",
    })
    $emit("changeScene", 0)
  } else {
    ElMessage({
      type: "error",
      message: "添加SKU失败",
    })
  }
}

defineExpose({
  initSkuData,
})
</script>

<style scoped>
.SelectWidth {
  width: 180px;
}
</style>
