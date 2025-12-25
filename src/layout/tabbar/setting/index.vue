<template>
  <el-button
    @click="updateRefsh"
    type=""
    size="default"
    circle
    icon="Refresh"
  ></el-button>
  <el-button
    @click="fullScreen"
    type=""
    size="default"
    circle
    icon="FullScreen"
  ></el-button>
  <!-- 主题颜色设置 -->
  <el-popover
    placement="bottom"
    title="主题颜色"
    :width="300"
    :visible="visible"
  >
    <template #reference>
      <el-button
        @click="showPopover"
        type=""
        size="default"
        circle
        icon="Setting"
      ></el-button>
    </template>
    <el-form>
      <el-form-item label="主题颜色">
        <el-color-picker
          @change="setColor"
          v-model="color"
          show-alpha
          :predefine="predefineColors"
        />
      </el-form-item>
      <el-form-item label="暗黑模式">
        <el-switch
          @change="changeDark"
          v-model="dark"
          inline-prompt
          active-icon="MoonNight"
          inactive-icon="Sunny"
        ></el-switch>
      </el-form-item>
      <el-button @click="exitPorover" type="">退出</el-button>
    </el-form>
  </el-popover>

  <el-image class="image" :src="userStore.avatar"></el-image>
  <!-- 下拉菜单 -->
  <el-dropdown>
    <span class="el-dropdown-link">
      {{ userStore.username }}
      <el-icon class="el-icon--right">
        <arrow-down />
      </el-icon>
    </span>
    <template #dropdown>
      <el-dropdown-menu>
        <el-dropdown-item @click="logout">退出登录</el-dropdown-item>
      </el-dropdown-menu>
    </template>
  </el-dropdown>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { useRouter, useRoute } from "vue-router"
import useLayoutSettingStore from "@/store/modules/setting"
import useUserStore from "@/store/modules/user"
// @ts-ignore
import cloneDeep from "lodash/cloneDeep"
import router from "@/router"

let layoutSettingStore = useLayoutSettingStore()
let userStore = useUserStore()
let $router = useRouter()
let $route = useRoute()
let visible = ref<boolean>(false) // 弹出框的显示|隐藏
let dark = ref<boolean>(false) // 收集开关数据

// 取色器组件相关数据
const color = ref("rgba(255, 69, 0, 0.68)")
const predefineColors = ref([
  "#ff4500",
  "#ff8c00",
  "#ffd700",
  "#90ee90",
  "#00ced1",
  "#1e90ff",
  "#c71585",
  "rgba(255, 69, 0, 0.68)",
  "rgb(255, 120, 0)",
  "hsv(51, 100, 98)",
  "hsva(120, 40, 94, 0.5)",
  "hsl(181, 100%, 37%)",
  "hsla(209, 100%, 56%, 0.73)",
  "#c7158577",
])

// 刷新DOM
const updateRefsh = () => {
  layoutSettingStore.refsh = !layoutSettingStore.refsh
}
// 控制全屏
const fullScreen = () => {
  // DOM对象的一个属性：可用来判断当前是否全屏[全屏：true，否则：null]
  let full = document.fullscreenElement
  // 切换全屏
  if (full == null) {
    // 文档根节点的方法requestFullscreen,实现全屏
    document.documentElement.requestFullscreen()
  } else {
    // 退出全屏
    document.exitFullscreen()
  }
}
// 退出登录
const logout = async () => {
  // 第一：告诉服务器退出登录了
  // 第二：清空用户信息
  // 第三：跳转页面
  await userStore.userLogout()
  let nowRoute: any = router.getRoutes().find((r) => r.path == $route.path)
  router.removeRoute(nowRoute.name)

  $router.push({
    path: "/login",
    query: {
      redirect: $route.path,
    },
  })
}
// 显示弹出框
const showPopover = () => {
  visible.value = true
}
// 退出弹出框
const exitPorover = () => {
  visible.value = false
}
// switch切换主题颜色
const changeDark = () => {
  // 获取html根节点
  let html = document.documentElement
  // 判断html是否有类名dark
  dark.value ? (html.className = "dark") : (html.className = "")
}
// 主题颜色设置
const setColor = () => {
  // 通知js修改根节点样式对象的属性与属性值
  const el = document.documentElement
  el.style.setProperty("--el-color-primary", color.value)
}
</script>

<script lang="ts">
export default {
  name: "Setting",
}
</script>

<style scoped lang="scss">
.image {
  width: 2rem;
  height: 2rem;
  margin: 0 0.625rem 0 0.625rem;
}
</style>
