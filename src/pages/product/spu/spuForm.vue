<template>
  <el-form label-width="100px">
    <el-form-item label="spu名称">
      <el-input v-model="spuParams.spuName" placeholder="输入名称"></el-input>
    </el-form-item>
    <el-form-item label="spu品牌">
      <el-select v-model="spuParams.tmId">
        <el-option
          v-for="(item, index) in allTradeMark"
          :label="item.tmName"
          :key="item.id"
          :value="item.id"
        ></el-option>
      </el-select>
    </el-form-item>
    <el-form-item label="spu描述">
      <el-input
        v-model="spuParams.description"
        type="textarea"
        placeholder="描述信息"
      ></el-input>
    </el-form-item>
    <el-form-item label="spu图标">
      <el-upload
        v-model:file-list="imgList"
        action="/api/admin/product/fileUpload"
        list-type="picture-card"
        :on-preview="handlePictureCardPreview"
        :on-remove="handleRemove"
      >
        <el-icon>
          <Plus />
        </el-icon>
      </el-upload>

      <el-dialog v-model="dialogVisible">
        <img
          w-full
          :src="dialogImageUrl"
          style="width: 100%; height: 100%"
          alt="Preview Image"
        />
      </el-dialog>
    </el-form-item>
    <el-form-item label="spu销售属性">
      <el-select
        v-model="saleAttrIdAndValueName"
        :placeholder="
          unSelectSaleAttr.length
            ? `还未选择${unSelectSaleAttr.length}个`
            : `无`
        "
      >
        <el-option
          :value="`${item.id}:${item.name}`"
          v-for="(item, index) in unSelectSaleAttr"
          :key="item.id"
          :label="item.name"
        ></el-option>
      </el-select>
      <el-button
        @click="addSaleAttr"
        :disabled="saleAttrIdAndValueName ? false : true"
        type="primary"
        style="margin: 0 10px"
        icon="Plus"
      >
        添加属性
      </el-button>
      <!-- table展示销售属性与属性值 -->
      <el-table border style="margin: 10px 0" :data="saleAttr">
        <el-table-column
          label="序号"
          type="index"
          align="center"
          width="80px"
        ></el-table-column>
        <el-table-column label="销售属性名称" width="120px">
          <template #="{ row, $index }">
            <span>{{ row.saleAttrName }}</span>
          </template>
        </el-table-column>
        <el-table-column label="销售属性值">
          <template #="{ row, $index }">
            <el-tag
              @close="row.spuSaleAttrValueList.splice($index, 1)"
              v-for="(item, index) in row.spuSaleAttrValueList"
              :key="item.id"
              class="mx-1"
              style="margin: 0 10px"
              closable
            >
              {{ item.saleAttrValueName }}
            </el-tag>
            <el-input
              @blur="toLook(row)"
              v-model="row.saleAttrValue"
              v-if="row.flag == true"
              size="small"
              style="width: 5rem"
              placeholder="输入属性值"
            ></el-input>
            <el-button
              @click="toEdit(row)"
              v-else
              type="success"
              size="small"
              icon="Plus"
            ></el-button>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="120px">
          <template #="{ row, $index }">
            <el-button
              @click="saleAttr.splice($index, 1)"
              size="small"
              type="danger"
              icon="Delete"
            ></el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-form-item>
    <el-form-item>
      <el-button
        :disabled="saleAttr.length > 0 ? false : true"
        @click="save"
        type="success"
      >
        保存
      </el-button>
      <el-button @click="$emit('changeScene', 0)" type="warning">
        取消
      </el-button>
    </el-form-item>
  </el-form>
</template>

<script setup lang="ts">
import { ref, computed } from "vue"
import type {
  HasSaleAttr,
  SaleAttr,
  SpuImg,
  Trademark,
  SpuData,
  AllTradeMark,
  SpuHasImg,
  SaleAttrResponseData,
  HasSaleAttrResponseData,
  SaleAttrValue,
} from "@/api/product/spu/type"
import {
  reqAllTradeMark,
  reqSpuImageList,
  reqSpuHasSaleAttr,
  reqAllSaleAttr,
  reqAddOrUpdateSpu,
} from "@/api/product/spu"
import { ElMessage } from "element-plus"

let $emit = defineEmits(["changeScene"])
// 存储spu数据
let allTradeMark = ref<Trademark[]>([])
// spu图片
let imgList = ref<SpuImg[]>([])
// spu销售属性值
let saleAttr = ref<SaleAttr[]>([])
// 所有销售属性
let allSaleAttr = ref<HasSaleAttr[]>([])
// 存储已有spu对象
let spuParams = ref<SpuData>({
  category3Id: 0,
  spuName: "",
  description: "",
  tmId: 0, // 品牌id,如OPPO的id是5
  spuImageList: [],
  spuSaleAttrList: [],
})
// 对话框的展示与隐藏
let dialogVisible = ref(false)
// 存储预览的地址
let dialogImageUrl = ref("")
// 将来收集还未选择的销售属性id与名称
let saleAttrIdAndValueName = ref("")

// 子组件的方法
const initHasSpuData = async (spu: SpuData) => {
  // 存储已有spu对象
  spuParams.value = spu
  // spu即为父组件传递过来的
  // 获取全部品牌数据
  let result: AllTradeMark = await reqAllTradeMark()
  // 某品牌下全部图片
  let result1: SpuHasImg = await reqSpuImageList(spu.id!)
  // spu销售属性数据
  let result2: SaleAttrResponseData = await reqSpuHasSaleAttr(spu.id!)
  // 全部spu销售属性
  let result3: HasSaleAttrResponseData = await reqAllSaleAttr()

  // 全部品牌数据
  allTradeMark.value = result.data
  // spu照片
  imgList.value = result1.data.map((item) => {
    return {
      name: item.imgName,
      url: item.imgUrl,
    }
  })
  saleAttr.value = result2.data
  allSaleAttr.value = result3.data
}
// 照片点击预览触发的钩子
const handlePictureCardPreview = (file: any) => {
  // file为点击图片获取的图片对象
  dialogImageUrl.value = file.url
  // 对话框弹出来
  dialogVisible.value = true
}
// 照片删除触发的钩子
const handleRemove = (uploadFile: any) => {
  ElMessage({
    type: "success",
    message: `已删除名为${uploadFile.name}的照片`,
  })
}
// 计算当前spu还未拥有的销售属性
let unSelectSaleAttr = computed(() => {
  let unSelectArr = allSaleAttr.value.filter((item) => {
    return saleAttr.value.every((item1) => {
      return item.name != item1.saleAttrName
    })
  })
  return unSelectArr
})
// 添加销售属性
const addSaleAttr = () => {
  const [baseSaleAttrId, saleAttrName] = saleAttrIdAndValueName.value.split(":")
  // 一个新销售属性对象，将来给服务器
  let newSaleAttr: SaleAttr = {
    baseSaleAttrId,
    saleAttrName,
    spuSaleAttrValueList: [],
  }
  // 加进去
  saleAttr.value.push(newSaleAttr)
  // 清空收集的数据
  saleAttrIdAndValueName.value = ""
}
// 属性值按钮的点击事件
const toEdit = (row: SaleAttr) => {
  row.flag = true
  row.saleAttrValue = ""
}
// 表单元素失去焦点
const toLook = (row: SaleAttr) => {
  // 整理收集的id与名字
  const { baseSaleAttrId, saleAttrValue } = row
  // 整理成服务器需要的属性值形式
  let newSaleAttrValue: SaleAttrValue = {
    baseSaleAttrId,
    saleAttrValueName: saleAttrValue as string,
  }

  if (saleAttrValue!.trim() == "") {
    ElMessage({
      type: "error",
      message: "不能为空",
    })
    return
  }

  let repeat = row.spuSaleAttrValueList.find((item) => {
    return item.saleAttrValueName == saleAttrValue
  })
  if (repeat) {
    ElMessage({
      type: "error",
      message: "不能重复",
    })
    return
  }

  row.spuSaleAttrValueList.push(newSaleAttrValue)
  row.flag = false
}
// 保存
const save = async () => {
  // 整理照片数据
  spuParams.value.spuImageList = imgList.value.map((item: any) => {
    return {
      imgName: item.name,
      // 上传图片成功element返回个response，有response就表示新增
      imgUrl: item.response ? item.response.data : item.url,
    }
  })
  // 销售属性数据
  spuParams.value.spuSaleAttrList = saleAttr.value
  let result = await reqAddOrUpdateSpu(spuParams.value)
  if (result.code == 200) {
    $emit("changeScene", 0)
    ElMessage({
      type: "success",
      message: spuParams.value.id ? "更新成功" : "添加成功",
    })
  } else {
    ElMessage({
      type: "error",
      message: spuParams.value.id ? "更新失败" : "添加失败",
    })
  }
}

// 添加spu
const initAddSpu = async (c3Id: any) => {
  // 清空上次数据
  Object.assign(spuParams.value, {
    category3Id: 0,
    spuName: "",
    description: "",
    tmId: 0, // 品牌id,如OPPO的id是5
    spuImageList: [],
    spuSaleAttrList: [],
  })
  // 清空照片
  imgList.value = []
  // 清空销售属性
  saleAttr.value = []
  saleAttrIdAndValueName.value = ""
  // 获取c3id
  spuParams.value.category3Id = c3Id
  // 获取全部品牌
  let result: AllTradeMark = await reqAllTradeMark()
  // 获取属性列表：颜色、版本、尺寸
  let result1: HasSaleAttrResponseData = await reqAllSaleAttr()
  // 存储数据
  allTradeMark.value = result.data
  allSaleAttr.value = result1.data
}
// 对外暴露
defineExpose({
  initHasSpuData,
  initAddSpu,
})
</script>

<style scoped></style>
