<template>
  <el-card>
    <el-form :inline="true" class="form">
      <el-form-item label="职位搜索">
        <el-input v-model="keyWord" placeholder="输入关键字"></el-input>
      </el-form-item>
      <el-form-item>
        <el-button
          @click="search"
          type="primary"
          :disabled="keyWord ? false : true"
        >
          搜索
        </el-button>
        <el-button @click="reset" type="primary">重置</el-button>
      </el-form-item>
    </el-form>
  </el-card>
  <el-card style="margin: 10px 0">
    <el-button @click="addRole" type="primary" size="default" icon="Plus">
      添加职位
    </el-button>
    <el-table :border="true" style="margin: 10px 0" :data="allRole">
      <el-table-column label="#" type="index" align="center"></el-table-column>
      <el-table-column label="ID" align="center" prop="id"></el-table-column>
      <el-table-column
        label="职位名称"
        align="center"
        prop="roleName"
        show-overflow-tooltip
      ></el-table-column>
      <el-table-column
        label="创建时间"
        align="center"
        prop="createTime"
        show-overflow-tooltip
      ></el-table-column>
      <el-table-column
        label="更新时间"
        align="center"
        prop="updateTime"
        show-overflow-tooltip
      ></el-table-column>
      <el-table-column label="操作" width="280px" align="center">
        <template #="{ row, $index }">
          <el-button
            @click="setPermisstion(row)"
            type=""
            size="small"
            icon="User"
          >
            分配权限
          </el-button>
          <el-button @click="updateRole(row)" type="" size="small" icon="Edit">
            编辑
          </el-button>
          <el-button
            @click="removeRole(row.id)"
            type=""
            size="small"
            icon="Delete"
          >
            删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination
      v-model:current-page="pageNo"
      v-model:page-size="pageSize"
      :page-sizes="[3, 5, 7]"
      :background="true"
      layout="prev, pager, next, jumper,->,sizes,total"
      :total="total"
      @current-change="getHasRole"
      @size-change="sizeChange"
    />
  </el-card>
  <!-- 添加|更新职位 -->
  <el-dialog
    v-model="dialogVisite"
    :title="`${RoleParmas.id ? '编辑职位' : '添加职位'}`"
  >
    <el-form ref="form" :model="RoleParmas" :rules="rules">
      <el-form-item label="职位名称" prop="roleName">
        <el-input
          v-model="RoleParmas.roleName"
          placeholder="输入职位名称"
        ></el-input>
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="dialogVisite = false" type="">取消</el-button>
      <el-button @click="save" type="">确定</el-button>
    </template>
  </el-dialog>
  <!-- 抽屉组件：分配职位的菜单权限与按钮权限 -->
  <el-drawer v-model="drawer">
    <template #header>
      <h4>分配权限</h4>
    </template>
    <template #default>
      <!-- 树形框架 -->
      <el-tree
        ref="tree"
        :data="menuArr"
        show-checkbox
        node-key="id"
        default-expand-all
        :default-checked-keys="selectaarr"
        :props="defaultProps"
      />
    </template>
    <template #footer>
      <div style="flex: auto">
        <el-button @click="drawer = false">取消</el-button>
        <el-button @click="handler" type="primary">确定</el-button>
      </div>
    </template>
  </el-drawer>
</template>

<script setup lang="ts">
import {
  reqRemoveRole,
  reqAddOrUpdateRole,
  reqAllMenuList,
  reqAllRoleList,
  reqSetPermisstion,
} from "@/api/acl/role"
import type {
  RoleResponseData,
  Records,
  RoleData,
  MenuResponseData,
  MenuList,
} from "@/api/acl/role/type"
import useLayOutSettingStore from "@/store/modules/setting"
import { ElMessage } from "element-plus"
import { ref, onMounted, reactive, nextTick } from "vue"

let pageNo = ref(1)
let pageSize = ref(10)
let keyWord = ref("") // 搜索职位关键字
let allRole = ref<Records>([]) // 存储全部已有职位
let total = ref(0) // 职位总个数
let settingStore = useLayOutSettingStore() // 仓库
let dialogVisite = ref(false) // 控制对话框显示|隐藏
let RoleParmas = reactive<RoleData>({
  roleName: "",
}) // 搜集新增岗位数据
let form = ref() // form组件实例
let drawer = ref(false) // 抽屉显示与隐藏
let menuArr = ref<MenuList>([]) // 存储用户权限数据
let selectaarr = ref([]) // 存储勾选节点的id（四级）
let tree = ref() // el-tree组件实例

const defaultProps = {
  children: "children",
  label: "name",
} // 树形控件的属性

// 全部用户信息
const getHasRole = async (pager = 1) => {
  pageNo.value = pager
  let result: RoleResponseData = await reqAllRoleList(
    pageNo.value,
    pageSize.value,
    keyWord.value,
  )
  if (result.code == 200) {
    allRole.value = result.data.records
    total.value = result.data.total
  }
}
// 分页器下拉菜单
const sizeChange = () => {
  getHasRole()
}
// 搜索按钮
const search = () => {
  getHasRole()
  keyWord.value = ""
}
// 重置按钮
const reset = () => {
  settingStore.refsh = !settingStore.refsh
}
// 添加职位按钮
const addRole = () => {
  dialogVisite.value = true
  Object.assign(RoleParmas, { roleName: "", id: null })
  nextTick(() => {
    form.value.clearValidate("roleName")
  })
}
// 编辑按钮
const updateRole = (row: RoleData) => {
  dialogVisite.value = true
  RoleParmas.roleName = row.roleName
  RoleParmas.id = row.id
  nextTick(() => {
    form.value.clearValidate("roleName")
  })
}
// 确定按钮
const save = async () => {
  await form.value.validate()
  let result: any = await reqAddOrUpdateRole(RoleParmas)
  if (result.code == 200) {
    ElMessage({
      type: "success",
      message: RoleParmas.id ? "更新成功" : "添加成功",
    })
    dialogVisite.value = false
    getHasRole(RoleParmas.id ? pageNo.value : 1)
  }
}
// 分配权限按钮
const setPermisstion = async (row: RoleData) => {
  drawer.value = true
  selectaarr.value = []
  Object.assign(RoleParmas, row)
  let result: MenuResponseData = await reqAllMenuList(row.id!)
  if (result.code == 200) {
    menuArr.value = result.data
    fillterSelectArr(menuArr.value, selectaarr.value)
  }
}
//  用递归求出select为true的id
const fillterSelectArr = (allData: any, initArr: any) => {
  allData.forEach((element: any) => {
    if (element.level == 4 && element.select) {
      initArr.push(element.id)
    }
    if (element.children.length > 0) {
      fillterSelectArr(element.children, initArr)
    }
  })
  return
}
// 抽屉确定按钮回调
const handler = async () => {
  // 职位id
  const roleId = RoleParmas.id!
  // 选中节点的id
  let arr = tree.value.getCheckedKeys()
  // 半选的id
  let arr1 = tree.value.getHalfCheckedKeys()
  let permissionId = arr.concat(arr1)
  // 下发权限
  let result: any = await reqSetPermisstion(roleId, permissionId)
  if (result.code == 200) {
    drawer.value = false
    ElMessage({ type: "success", message: "分配权限成功" })
    window.location.reload()
  }
}
// 删除职位按钮
const removeRole = async (roleId: number) => {
  let result: any = await reqRemoveRole(roleId)
  if (result.code == 200) {
    ElMessage({ type: "success", message: "删除成功" })
    getHasRole(allRole.value.length > 1 ? pageNo.value : pageNo.value - 1)
  }
}

const validatorRoleName = (_rule: any, value: any, callBack: any) => {
  if (value.trim().length >= 2) {
    callBack()
  } else {
    callBack(new Error("为两位字符"))
  }
}
const rules = {
  roleName: [{ required: true, trigger: "blur", validator: validatorRoleName }],
}

onMounted(() => {
  getHasRole()
})
</script>

<style scoped>
.form {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 50px;
}
</style>
