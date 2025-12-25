<template>
  <el-table
    :data="PermistionArr"
    style="width: 100%; margin-bottom: 20px"
    row-key="id"
    border
  >
    <el-table-column label="名称" prop="name"></el-table-column>
    <el-table-column label="权限值" prop="code"></el-table-column>
    <el-table-column label="修改时间" prop="updateTime"></el-table-column>
    <el-table-column label="操作">
      <template #="{ row, $index }">
        <el-button
          @click="addPermission(row)"
          type=""
          size="small"
          :disabled="row.level == 4"
        >
          {{ row.level == 3 ? "添加功能" : "添加菜单" }}
        </el-button>
        <el-button
          @click="updatePermission(row)"
          type=""
          size="small"
          :disabled="row.level == 1 ? true : false"
        >
          编辑
        </el-button>
        <el-popconfirm
          :title="`确定删除${row.name}?`"
          width="260px"
          @confirm="removeMenu(row.id)"
        >
          <template #reference>
            <el-button
              type=""
              size="small"
              :disabled="row.level == 1 ? true : false"
            >
              删除
            </el-button>
          </template>
        </el-popconfirm>
      </template>
    </el-table-column>
  </el-table>
  <!-- 添加或更新 -->
  <el-dialog
    v-model="dialogVisible"
    :title="`${menuData.id ? '编辑菜单' : '添加菜单'}`"
    width="500"
  >
    <el-form>
      <el-form-item label="名称" label-width="60px">
        <el-input v-model="menuData.name"></el-input>
      </el-form-item>
      <el-form-item label="权限值" label-width="60px">
        <el-input v-model="menuData.code"></el-input>
      </el-form-item>
    </el-form>
    <template #footer>
      <div>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="save">确定</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, onMounted, reactive } from "vue"
import {
  reqDeleteMenu,
  reqAllOrUpdateMenu,
  reqAllPermission,
} from "@/api/acl/permission"
import type {
  PermisstionResponseData,
  PermisstionList,
  Permisstion,
  MenuParams,
} from "@/api/acl/permission/type"
import { ElMessage } from "element-plus"

let PermistionArr = ref<PermisstionList>([]) //  菜单数据
let dialogVisible = ref(false)
let menuData = reactive<MenuParams>({
  id: 0,
  pid: 0,
  name: "",
  level: 0,
  code: "",
})

const getHasPermisstion = async () => {
  let result: PermisstionResponseData = await reqAllPermission()
  if (result.code == 200) {
    PermistionArr.value = result.data
  }
}
// 编辑按钮
const updatePermission = (row: Permisstion) => {
  dialogVisible.value = true
  Object.assign(menuData, row)
}
// 添加菜单回调
const addPermission = (row: Permisstion) => {
  dialogVisible.value = true
  Object.assign(menuData, {
    id: 0,
    pid: 0,
    name: "",
    level: 0,
    code: "",
  })
  menuData.pid = row.id!
  menuData.level = row.level + 1
}
// 确定按钮回调
const save = async () => {
  let result: any = await reqAllOrUpdateMenu(menuData)
  if (result.code == 200) {
    ElMessage({
      type: "success",
      message: menuData.id ? "更新成功" : "添加成功",
    })
    getHasPermisstion()
    dialogVisible.value = false
  }
}
// 删除回调按钮
const removeMenu = async (id: number) => {
  let result: any = await reqDeleteMenu(id)
  if (result.code == 200) {
    ElMessage({ type: "success", message: "删除成功" })
    getHasPermisstion()
  }
}

onMounted(() => {
  getHasPermisstion()
})
</script>

<style scoped></style>
