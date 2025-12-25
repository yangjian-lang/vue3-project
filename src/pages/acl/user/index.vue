<template>
  <el-card style="height: 80px">
    <el-form :inline="true" class="form">
      <el-form-item label="用户名称">
        <el-input v-model="keyword" placeholder="输入用户名"></el-input>
      </el-form-item>
      <el-form-item>
        <el-button @click="search" type="">搜索</el-button>
        <el-button type="">重置</el-button>
      </el-form-item>
    </el-form>
  </el-card>
  <el-card style="margin: 10px 0">
    <el-button @click="addUser" type="">添加用户</el-button>
    <el-button
      @click="deleteSelectUser"
      :disabled="selectIdArr.length ? false : true"
      type="danger"
    >
      批量删除
    </el-button>
    <!-- 展示用户信息 -->
    <el-table
      @selection-change="selectChange"
      style="margin: 10px 0"
      border
      :data="userArr"
    >
      <el-table-column type="selection" align="center"></el-table-column>
      <el-table-column label="#" align="center" type="index"></el-table-column>
      <el-table-column label="id" align="center" prop="id"></el-table-column>
      <el-table-column
        label="用户名字"
        align="center"
        prop="name"
      ></el-table-column>
      <el-table-column
        label="用户名称"
        show-overflow-tooltip
        align="center"
        prop="username"
      ></el-table-column>
      <el-table-column
        label="用户角色"
        show-overflow-tooltip
        align="center"
        prop="roleName"
      ></el-table-column>
      <el-table-column
        label="创建时间"
        show-overflow-tooltip
        align="center"
        prop="createTime"
      ></el-table-column>
      <el-table-column
        label="更新时间"
        show-overflow-tooltip
        align="center"
        prop="updateTime"
      ></el-table-column>
      <el-table-column
        label="操作"
        show-overflow-tooltip
        width="300px"
        align="center"
      >
        <template #="{ row, $index }">
          <el-button @click="setRole(row)" type="" size="small" icon="User">
            分配角色
          </el-button>
          <el-button @click="updateUser(row)" type="" size="small" icon="Edit">
            编辑
          </el-button>
          <el-button
            @click="deleteUser(row.id)"
            type=""
            size="small"
            icon="Delete"
          >
            删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <!-- 分页器 -->
    <el-pagination
      v-model:current-page="pageNo"
      v-model:page-size="pageSize"
      :page-sizes="[2, 5, 7, 9, 11]"
      @size-change="handler"
      @current-change="getHasUser"
      :background="true"
      layout="prev, pager, next, jumper ,-> ,total, sizes, "
      :total="total"
    />
  </el-card>
  <!-- 抽屉：添加|更新账户 -->
  <el-drawer v-model="drawer">
    <template #header>
      <h4>{{ userParams.id ? "修改用户" : "添加用户" }}</h4>
    </template>
    <template #default>
      <el-form :model="userParams" :rules="rules" ref="formRef">
        <el-form-item prop="name" label="用户姓名">
          <el-input v-model="userParams.name" placeholder="输入姓名"></el-input>
        </el-form-item>
        <el-form-item prop="username" label="用户呢称">
          <el-input
            v-model="userParams.username"
            placeholder="输入呢称"
          ></el-input>
        </el-form-item>
        <el-form-item v-if="!userParams.id" prop="password" label="用户密码">
          <el-input
            v-model.number="userParams.password"
            placeholder="输入密码"
          ></el-input>
        </el-form-item>
      </el-form>
    </template>
    <template #footer>
      <div style="flex: auto">
        <el-button @click="cancel">取消</el-button>
        <el-button @click="save" type="primary">确定</el-button>
      </div>
    </template>
  </el-drawer>
  <!-- 抽屉结构：用户某个已有账户进行职位分配 -->
  <el-drawer v-model="drawer1">
    <template #header>
      <h4>分配角色</h4>
    </template>
    <template #default>
      <el-form>
        <el-form-item label="用户姓名">
          <el-input v-model="userParams.name" :disabled="true"></el-input>
        </el-form-item>
        <el-form-item label="职位列表">
          <el-checkbox
            v-model="checkAll"
            :indeterminate="isIndeterminate"
            @change="handleCheckAllChange"
          >
            全选
          </el-checkbox>
          <el-checkbox-group
            v-model="userRole"
            @change="handleCheckedCitiesChange"
          >
            <el-checkbox
              v-for="(item, index) in allRole"
              :label="item"
              :key="item.id"
            >
              {{ item.roleName }}
            </el-checkbox>
          </el-checkbox-group>
        </el-form-item>
      </el-form>
    </template>
    <template #footer>
      <div style="flex: auto">
        <el-button type="primary" @click="confirmClick">确定</el-button>
      </div>
    </template>
  </el-drawer>
</template>

<script setup lang="ts">
import {
  reqSelectUser,
  reqRemoveUser,
  reqAddOrUpdateUser,
  reqAllRole,
  reqSetUserRole,
  reqUserInfo,
} from "@/api/acl/user"
import type {
  SetRoleData,
  UserResponseData,
  Records,
  User,
  AllRoleResponseData,
  AllRole,
} from "@/api/acl/user/type"
import { ElMessage } from "element-plus"
import { ref, reactive, onMounted, nextTick } from "vue"

let pageNo = ref(1)
let pageSize = ref(5)
let userArr = ref<Records>([]) //  存储全部用户数组
let total = ref(0) // 用户总个数
let drawer = ref(false) // 抽屉显示|隐藏
let userParams = reactive<User>({
  id: undefined,
  name: "",
  username: "",
  password: "",
}) // 添加|修改用户
let formRef = ref() // form组件实例
let drawer1 = ref(false) // 控制分配角色抽屉显示与隐藏
let allRole = ref<AllRole>([]) // 全部职位数据
let userRole = ref<AllRole>([]) // 当前用户已有职位
let checkAll = ref(false) // 全选复选框
const isIndeterminate = ref(true) // 设置不确定状态，负责样式控制
let selectIdArr = ref<User[]>([]) // 存储批量删除的id
let keyword = ref("") // 收集用户输入的关键字

// 获取全部已有的用户信息
const getHasUser = async (pager = 1) => {
  pageNo.value = pager
  let result: UserResponseData = await reqUserInfo(
    pageNo.value,
    pageSize.value,
    keyword.value,
  )
  if (result.code == 200) {
    total.value = result.data.total
    userArr.value = result.data.records
  }
}
// 分页器下拉菜单回调
const handler = () => {
  getHasUser()
}
// 添加用户
const addUser = () => {
  drawer.value = true
  Object.assign(userParams, {
    username: "",
    name: "",
    password: "",
    id: undefined,
  })
  // 清掉上次校验信息
  nextTick(() => {
    formRef.value.clearValidate("username")
    formRef.value.clearValidate("name")
    formRef.value.clearValidate("password")
  })
}
// 修改用户
const updateUser = (row: User) => {
  drawer.value = true
  Object.assign(userParams, row)
  // 清掉上次校验错误提示信息
  nextTick(() => {
    formRef.value.clearValidate("username")
    formRef.value.clearValidate("name")
  })
}
// 保存按钮
const save = async () => {
  // 务必等到效验成功之后在发请求
  await formRef.value.validate()
  let result: any = await reqAddOrUpdateUser(userParams)
  if (result.code == 200) {
    drawer.value = false
    ElMessage({
      type: "success",
      message: userParams.id ? "更新成功" : "添加成功",
    })
    // 有id为更新用户，留在当前页
    getHasUser(userParams.id ? pageNo.value : 1)
    // 若修改为当前账户信息，让浏览器自动刷新一次，写了这个上面语句就可有可无了
    window.location.reload()
  } else {
    drawer.value = false
    ElMessage({
      type: "error",
      message: userParams.id ? "更新失败" : "添加失败",
    })
  }
}
// 取消按钮
const cancel = () => {
  drawer.value = false
}
// 自定义校验回调函数
const validatorUsername = (rule: any, value: any, callBack: any) => {
  if (value.trim().length >= 5) {
    callBack()
  } else {
    callBack(
      new Error(
        `${rule.field == "username" ? "呢称" : "姓名"}` + "长度至少为5",
      ),
    )
  }
}
const validatorPassword = (_rule: any, value: any, callBack: any) => {
  let regexp = /\d{6,}/i
  if (regexp.test(value)) {
    callBack()
  } else {
    callBack(new Error("密码长度至少为6位数数字"))
  }
}
// 校验规则
const rules = {
  username: [{ required: true, trigger: "blur", validator: validatorUsername }],
  name: [{ required: true, trigger: "blur", validator: validatorUsername }],
  password: [{ required: true, trigger: "blur", validator: validatorPassword }],
}
// 分配角色按钮回调抽屉
const setRole = async (row: User) => {
  drawer1.value = true
  Object.assign(userParams, row)
  let result: AllRoleResponseData = await reqAllRole(userParams.id!)
  if (result.code == 200) {
    allRole.value = result.data.allRolesList
    userRole.value = result.data.assignRoles
  }
}
// 全选复选框chang事件
const handleCheckAllChange = (val: boolean) => {
  userRole.value = val ? allRole.value : []
  isIndeterminate.value = false
}
// 全选下面的单选框事件
const handleCheckedCitiesChange = (value: string[]) => {
  const checkedCount = value.length
  checkAll.value = checkedCount === allRole.value.length
  // 下面的逻辑就像，左开右开区间一样 : (0,allRole.value.length)
  isIndeterminate.value =
    checkedCount > 0 && checkedCount < allRole.value.length
}
// 确定按钮回调（分配职位）
const confirmClick = async () => {
  let userRoleId = userRole.value.map((item) => {
    return item.id!
  })
  let data: SetRoleData = { roleIdList: userRoleId, userId: userParams.id! }
  let result: any = await reqSetUserRole(data)
  if (result.code == 200) {
    ElMessage({ type: "success", message: "分配职位成功" })
    drawer1.value = false
    getHasUser(pageNo.value)
  }
}
// 删除某个用户
const deleteUser = async (userId: number) => {
  let result: any = await reqRemoveUser(userId)
  if (result.code == 200) {
    ElMessage({ type: "success", message: "删除成功" })
    getHasUser(userArr.value.length > 1 ? pageNo.value : pageNo.value - 1)
  }
}
// table复选框勾选时触发的条件
const selectChange = (value: any) => {
  selectIdArr.value = value
}
// 批量删除回调按钮
const deleteSelectUser = async () => {
  let deleteIdArr: number[] = selectIdArr.value.map((item) => {
    return item.id!
  })
  let result: any = await reqSelectUser(deleteIdArr)
  if (result.code == 200) {
    ElMessage({ type: "success", message: "删除成功" })
    getHasUser(userArr.value.length > 1 ? pageNo.value : pageNo.value - 1)
  }
}
// 搜索用户名
const search = async () => {
  getHasUser()
}

onMounted(() => {
  getHasUser()
})
</script>

<style scoped>
.form {
  display: flex;
  justify-content: space-between;
}
</style>
