<template>
  <div>
    <Category :scene="scene"></Category>
    <el-card style="margin: 10px 0">
      <div v-show="scene == 0">
        <el-button
          @click="addSpu"
          :disabled="categoryStore.c3Id ? false : true"
          type="primary"
          size="default"
          icon="Plus"
        >
          添加SPU
        </el-button>
        <el-table style="margin: 10px 0" border :data="records">
          <el-table-column
            label="序号"
            type="index"
            align="center"
            width="80px"
          ></el-table-column>
          <el-table-column label="SPU名称" prop="spuName"></el-table-column>
          <el-table-column label="SPU描述" prop="description"></el-table-column>
          <el-table-column label="SPU操作">
            <template #="{ row, $index }">
              <el-button
                @click="addSku(row)"
                type="primary"
                size="small"
                icon="Plus"
                title="添加SKU"
              ></el-button>
              <el-button
                @click="updateSpu(row)"
                type="warning"
                size="small"
                icon="Edit"
                title="修改SPU"
              ></el-button>
              <el-button
                @click="findSku(row)"
                type="info"
                size="small"
                icon="View"
                title="查看SKU列表"
              ></el-button>
              <el-button
                @click="deleteSpu(row)"
                type="danger"
                size="small"
                icon="Delete"
                title="删除SPU"
              ></el-button>
            </template>
          </el-table-column>
        </el-table>
        <!-- 分页器 -->
        <el-pagination
          @size-change="changeSize"
          @current-change="getHasSpu"
          v-model:current-page="pageNo"
          v-model:page-size="pageSize"
          :page-sizes="[3, 5, 7]"
          :background="true"
          layout="prev,pager,next,jumper,->,sizes,total"
          :total="total"
        ></el-pagination>
      </div>
      <spuForm
        ref="spu"
        @changeScene="changeScene"
        v-show="scene == 1"
      ></spuForm>
      <skuForm
        ref="sku"
        v-show="scene == 2"
        @changeScene="changeScene"
      ></skuForm>
      <!-- 展示sku数据 -->
      <el-dialog v-model="show" title="sku列表">
        <el-table border :data="skuArr">
          <el-table-column label="sku名称" prop="skuName"></el-table-column>
          <el-table-column label="sku价格" prop="price"></el-table-column>
          <el-table-column label="sku重量" prop="weight"></el-table-column>
          <el-table-column label="sku图片">
            <template #="{ row, $index }">
              <img
                :src="row.skuDefaultImg"
                style="width: 100px; height: 100px"
              />
            </template>
          </el-table-column>
        </el-table>
      </el-dialog>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onBeforeMount } from "vue"
import useCategoryStore from "@/store/modules/category"
import { reqHasSpu, reqSkuList, reqRemoveSpu } from "@/api/product/spu"
import skuForm from "@/pages/product/spu/skuForm.vue"
import spuForm from "@/pages/product/spu/spuForm.vue"
import type {
  HasSpuResponseData,
  Records,
  SkuData,
  SpuData,
} from "@/api/product/spu/type"
import { ElMessage } from "element-plus"

let scene = ref<number>(0) // 0场景、1新增|修改spu、2新增sku
let pageNo = ref<number>(1) // 页码
let pageSize = ref<number>(3) // 一页展示几条数据
let categoryStore = useCategoryStore()
let records = ref<Records>([]) // 已有spu的数据
let total = ref<number>(0)
let spu = ref<any>() //  子组件实例
let sku = ref<any>() //  子组件实例
let skuArr = ref<SkuData[]>([]) //  sku数据
let show = ref<boolean>(false)

// 获取全部SPU数据
const getHasSpu = async () => {
  let result: HasSpuResponseData = await reqHasSpu(
    pageNo.value,
    pageSize.value,
    categoryStore.c3Id,
  )
  if (result.code == 200) {
    records.value = result.data.records
    total.value = result.data.total
  }
}
// 分页器下拉菜单发生变化
const changeSize = () => {
  getHasSpu()
}
// 添加spu
const addSpu = () => {
  scene.value = 1
  spu.value.initAddSpu(categoryStore.c3Id)
}
// 子组件spuForm绑定的自定义事件
const changeScene = (num: number) => {
  scene.value = num
  getHasSpu()
}
// 修改spu
const updateSpu = (row: SpuData) => {
  scene.value = 1
  // 通过调用子组件对外暴露的方法，把spu数据传过去
  spu.value.initHasSpuData(row)
}
// 添加sku
const addSku = (row: SpuData) => {
  scene.value = 2
  sku.value.initSkuData(categoryStore.c1Id, categoryStore.c2Id, row)
}
// 查看sku
const findSku = async (row: SpuData) => {
  let result = await reqSkuList(row.id!)
  if (result.code == 200) {
    skuArr.value = result.data
    show.value = true
  }
}
// 删除spu
const deleteSpu = async (row: SpuData) => {
  let result: any = await reqRemoveSpu(row.id!)
  if (result.code == 200) {
    ElMessage({
      type: "success",
      message: "删除成功",
    })
    getHasSpu()
  } else {
    ElMessage({
      type: "error",
      message: "删除失败",
    })
  }
}

watch(
  () => categoryStore.c3Id,
  () => {
    // 必须保证有id
    if (!categoryStore.c3Id) return
    getHasSpu()
  },
)

// 路由组件销毁前，清空仓库关于分类的数据
onBeforeMount(() => {
  categoryStore.$reset()
})
</script>

<style scoped></style>
