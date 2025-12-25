<template>
  <el-card>
    <el-table border style="margin: 10px 0" :data="skuArr">
      <el-table-column
        label="序号"
        type="index"
        align="center"
        width="80px"
      ></el-table-column>
      <el-table-column
        label="名称"
        show-overflow-tooltip
        width="150px"
        prop="skuName"
      ></el-table-column>
      <el-table-column
        label="描述"
        show-overflow-tooltip
        width="150px"
        prop="skuDesc"
      ></el-table-column>
      <el-table-column label="图片" width="250px">
        <template #="{ row, $index }">
          <img style="width: 150px; height: 100px" :src="row.skuDefaultImg" />
        </template>
      </el-table-column>
      <el-table-column
        label="重量(g)"
        width="150px"
        prop="weight"
      ></el-table-column>
      <el-table-column
        label="价格(元宝)"
        width="150px"
        prop="price"
      ></el-table-column>
      <el-table-column label="操作" width="150px" fixed="right">
        <template #="{ row, $index }">
          <el-button
            @click="updateSale(row)"
            :type="row.isSale == 1 ? 'info' : 'success'"
            style="margin: 2px 0"
            :icon="row.isSale == 1 ? 'Bottom' : 'Top'"
          >
            {{ row.isSale == 1 ? "下架" : "上架" }}
          </el-button>
          <el-button type="warning" style="margin: 2px 0" icon="Edit">
            编辑
          </el-button>
          <el-button
            @click="findSku(row)"
            style="margin: 2px 0; background-color: pink"
            icon="InfoFilled"
          >
            查看
          </el-button>
          <el-button
            @click="removeSku(row.id)"
            type="danger"
            style="margin: 2px 0"
            icon="Delete"
          >
            删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination
      @size-change="changeSize"
      @current-change="changePage"
      v-model:current-page="pageNo"
      v-model:page-size="pageSize"
      :page-sizes="[5, 10, 20, 30]"
      :background="true"
      layout="prev,pager,next,jumper,->,sizes,total"
      :total="total"
    ></el-pagination>
    <!-- 抽屉组件 -->
    <el-drawer v-model="drawer2" :direction="direction">
      <template #header>
        <h4>商品详情展示</h4>
      </template>
      <template #default>
        <el-row style="margin: 10px 0">
          <el-col :span="6">名称</el-col>
          <el-col :span="18">{{ skuInfo.skuName }}</el-col>
        </el-row>
        <el-row style="margin: 10px 0">
          <el-col :span="6">描述</el-col>
          <el-col :span="18">{{ skuInfo.skuDesc }}</el-col>
        </el-row>
        <el-row style="margin: 10px 0">
          <el-col :span="6">价格</el-col>
          <el-col :span="18">{{ skuInfo.price }}</el-col>
        </el-row>
        <el-row style="margin: 10px 0">
          <el-col :span="6">平台属性</el-col>
          <el-col :span="18">
            <el-tag
              v-for="(item, index) in skuInfo.skuAttrValueList"
              :key="item.valueId"
              style="margin: 5px"
              type="danger"
            >
              {{ item.valueName }}
            </el-tag>
          </el-col>
        </el-row>
        <el-row style="margin: 10px 0">
          <el-col :span="6">销售属性</el-col>
          <el-col :span="18">
            <el-tag
              v-for="(item, index) in skuInfo.skuSaleAttrValueList"
              :key="item.saleAttrId"
              style="margin: 5px"
              type="danger"
            >
              {{ item.saleAttrValueName }}
            </el-tag>
          </el-col>
        </el-row>
        <el-row style="margin: 10px 0">
          <el-col :span="6">商品图片</el-col>
          <el-col :span="18">
            <el-carousel
              indicator-position="outside"
              trigger="click"
              :interval="2000"
              type="card"
              height="200px"
            >
              <el-carousel-item
                v-for="item in skuInfo.skuImageList"
                :key="item.id"
              >
                <img :src="item.imgUrl" style="width: 100%; height: 100%" />
              </el-carousel-item>
            </el-carousel>
          </el-col>
        </el-row>
      </template>
    </el-drawer>
  </el-card>
</template>

<script setup lang="ts">
import {
  reqCancelSale,
  reqSaleSku,
  reqSkuList,
  reqSkuInfo,
  reqRemoveSku,
} from "@/api/product/sku"
import { SkuResponseData, SkuData } from "@/api/product/sku/type"
import { ElMessage } from "element-plus"
import { ref, onMounted } from "vue"

let pageNo = ref(1) // 当前页码
let pageSize = ref(5) // 一页几条数据
let total = ref(0) // 一共多少条数据
let skuArr = ref<SkuData[]>([])
const drawer2 = ref<boolean>(false) //    控制显示与隐藏
const direction = ref("rtl") //  抽屉弹出方向
const skuInfo = ref<any>({}) // 每个商品详情

const getHasSku = async (pager = 1) => {
  pageNo.value = pager
  let result: SkuResponseData = await reqSkuList(pageNo.value, pageSize.value)
  if (result.code == 200) {
    total.value = result.data.total
    skuArr.value = result.data.records
  }
}
const changeSize = () => {
  getHasSku()
}
// 页码改变
const changePage = (nowPager: number) => {
  getHasSku(nowPager)
}
// 更新商品上下架状态
const updateSale = async (row: SkuData) => {
  // 1 上架，0 下架
  if (row.isSale == 1) {
    // 下架操作
    await reqCancelSale(row.id!)
    ElMessage({ type: "info", message: "下架成功" })
    // 重新获取一次更新后的数据
    getHasSku(pageNo.value)
  } else {
    // 上架操作
    await reqSaleSku(row.id!)
    ElMessage({ type: "success", message: "上架成功" })
    // 重新获取一次更新后的数据
    getHasSku(pageNo.value)
  }
}
// 查看商品详情
const findSku = async (row: SkuData) => {
  drawer2.value = true
  let result = await reqSkuInfo(row.id!)
  skuInfo.value = result.data
}
// 删除商品详情
const removeSku = async (skuId: number) => {
  let result: any = await reqRemoveSku(skuId)
  if (result.code == 200) {
    ElMessage({
      type: "success",
      message: "删除成功",
    })
    // 若最后一页的最后一条数据被删除，应返回前一页
    getHasSku(skuArr.value.length > 1 ? pageNo.value : pageNo.value - 1)
  } else {
    ElMessage({
      type: "error",
      message: "删除失败",
    })
  }
}

onMounted(() => {
  getHasSku()
})
</script>

<style scoped lang="scss">
.el-carousel__item h3 {
  color: #475669;
  opacity: 0.75;
  line-height: 200px;
  margin: 0;
  text-align: center;
}

.el-carousel__item:nth-child(2n) {
  background-color: #99a9bf;
}

.el-carousel__item:nth-child(2n + 1) {
  background-color: #d3dce6;
}
</style>
