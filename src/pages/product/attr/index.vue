<template>
  <Category :scene="scene"></Category>
  <el-card style="margin: 10px 0px">
    <div v-show="scene == 0">
      <el-button
        @click="addAttr"
        :disabled="categoryStore.c3Id ? false : true"
        type="primary"
        size="default"
        icon="Plus"
      >
        添加属性
      </el-button>
      <el-table border style="margin: 10px 0" :data="attrArr">
        <el-table-column
          label="序号"
          type="index"
          align="center"
          width="80px"
        ></el-table-column>
        <el-table-column
          label="属性名称"
          width="120px"
          prop="attrName"
        ></el-table-column>
        <el-table-column label="属性值名称">
          <template #="{ row, $index }">
            <el-tag
              style="margin: 0.3125rem"
              v-for="item in row.attrValueList"
              :key="item.id"
            >
              {{ item.valueName }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="120px">
          <template #="{ row, $index }">
            <el-button
              @click="updateAttr(row)"
              size="small"
              icon="Edit"
            ></el-button>
            <el-button
              @click="deleteAttr(row.id)"
              size="small"
              icon="Delete"
            ></el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
    <div v-show="scene == 1">
      <el-form :inline="true">
        <el-form-item label="属性名称">
          <el-input
            v-model="attrParams.attrName"
            placeholder="输入属性名"
          ></el-input>
        </el-form-item>
      </el-form>
      <el-button
        @click="addAttrValue"
        :disabled="attrParams.attrName ? false : true"
        type="primary"
        size="default"
        icon="Plus"
      >
        添加属性值
      </el-button>
      <el-button type="primary" size="default" @click="cancel">取消</el-button>
      <el-table border style="margin: 10px 0" :data="attrParams.attrValueList">
        <el-table-column
          label="序号"
          width="80px"
          type="index"
          align="center"
        ></el-table-column>
        <el-table-column label="属性名称">
          <template #="{ row, $index }">
            <el-input
              :ref="(vc: any) => (inputArr[$index] = vc)"
              v-if="row.flag"
              @blur="toLook(row, $index)"
              v-model="row.valueName"
              placeholder="输入属性值名"
            ></el-input>
            <div v-else @click="toEdit(row, $index)">{{ row.valueName }}</div>
          </template>
        </el-table-column>
        <el-table-column label="属性操作">
          <template #="{ row, $index }">
            <el-button
              @click="attrParams.attrValueList.splice($index, 1)"
              type="primary"
              size="small"
              icon="Delete"
            ></el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-button
        :disabled="attrParams.attrValueList.length ? false : true"
        type="primary"
        size="default"
        @click="save"
      >
        保存
      </el-button>
      <el-button type="primary" size="default" @click="cancel">取消</el-button>
    </div>
  </el-card>
</template>

<script setup lang="ts">
import { watch, ref, reactive, nextTick, onBeforeUnmount } from "vue"
import useCategoryStore from "@/store/modules/category"
import { reqAttr, reqAddOrUpdateAttr, reqRemoveAttr } from "@/api/product/attr"
import { ElMessage } from "element-plus"
import type {
  AttrResponseData,
  AttrDataObj,
  attrValueListObj,
} from "@/api/product/attr/type"

let categoryStore = useCategoryStore()
let attrArr = ref<AttrDataObj[]>([])
let scene = ref<number>(0) // 为0，显示table；为1，显示添加、修改
let inputArr = ref<any>([])
// 新增数据
let attrParams = reactive<AttrDataObj>({
  attrName: "", // 属性名
  categoryId: 0, // 三级分类ID
  categoryLevel: 3,
  attrValueList: [], // 属性值
})

watch(
  () => categoryStore.c3Id,
  () => {
    // 清空上次的请求数据
    attrArr.value = []
    // 三级分类有才能发请求
    if (!categoryStore.c3Id) return
    getAttr()
  },
)
// 获取属性和属性值
const getAttr = async () => {
  try {
    let { c1Id, c2Id, c3Id } = categoryStore
    let result: AttrResponseData = await reqAttr(c1Id, c2Id, c3Id)
    if (result.code == 200) attrArr.value = result.data
  } catch (error) {
    ElMessage({
      type: "error",
      message: "获取超时(>3s)",
    })
  }
}

// 添加属性按钮
const addAttr = () => {
  // 清空上次数据
  Object.assign(attrParams, {
    attrName: "",
    categoryId: categoryStore.c3Id,
    categoryLevel: 3,
    attrValueList: [],
  })
  scene.value = 1
}
// 修改属性
const updateAttr = (row: AttrDataObj) => {
  scene.value = 1
  Object.assign(attrParams, JSON.parse(JSON.stringify(row)))
}
// 取消回调
const cancel = () => {
  getAttr()
  scene.value = 0
}
// 添加属性值
const addAttrValue = () => {
  attrParams.attrValueList.push({
    valueName: "",
    flag: true, //控制每个属性值编辑与查看的切换
  })
  nextTick(() => {
    inputArr.value[attrParams.attrValueList.length - 1].focus()
  })
}
// 保存
const save = async () => {
  let result = await reqAddOrUpdateAttr(attrParams)
  // 新增或修改成功
  if (result.code == 200) {
    getAttr()
    scene.value = 0
    ElMessage({
      type: "success",
      message: attrParams.id ? "修改成功" : "新增成功",
    })
  } else {
    ElMessage({
      type: "error",
      message: attrParams.id ? "修改失败" : "新增失败",
    })
  }
}
// 属性值表单元素失去焦点
const toLook = (obj: attrValueListObj, $index: number) => {
  // 输入不能为空
  if (obj.valueName.trim() == "") {
    attrParams.attrValueList.splice($index, 1)
    ElMessage({
      type: "error",
      message: "输入不能为空",
    })
    return
  }
  // 输入不能重复
  let repeat = attrParams.attrValueList.find((item) => {
    if (obj != item) {
      return obj.valueName === item.valueName
    }
  })
  if (repeat) {
    // 删除重复数组
    attrParams.attrValueList.splice($index, 1)
    ElMessage({
      type: "error",
      message: "属性值不能重复",
    })
  }

  obj.flag = false
}
const toEdit = (obj: attrValueListObj, $index: number) => {
  obj.flag = true
  // nextTick:响应式数据发生变化，获取更新后的DOM
  nextTick(() => {
    inputArr.value[$index].focus()
  })
}
// 删除已有的属性
const deleteAttr = async (rowId: number) => {
  let result: any = await reqRemoveAttr(rowId)
  if (result.code == 200) {
    ElMessage({
      type: "success",
      message: "删除成功",
    })
    getAttr()
  } else {
    ElMessage({
      type: "error",
      message: "删除失败",
    })
  }
}
// 组件销毁时，把仓库清空
onBeforeUnmount(() => {
  // categoryStore.$reset()
})
</script>

<style scoped>
el-form {
  justify-content: center;
}
</style>
