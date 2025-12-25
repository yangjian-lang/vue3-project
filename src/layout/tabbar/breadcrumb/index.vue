<template>
  <el-icon :size="25">
    <component
      @click="changeIcon"
      :is="settingStore.fold ? 'CaretLeft' : 'CaretRight'"
    ></component>
  </el-icon>
  <!-- 左侧面包屑 -->
  <el-breadcrumb separator-icon="ArrowRight">
    <el-breadcrumb-item
      v-for="(item, index) in $route.matched"
      :key="index"
      v-show="item.meta.title"
      :to="item.path"
    >
      <el-icon>
        <component :is="item.meta.icon"></component>
      </el-icon>
      <span>{{ item.meta.title }}</span>
    </el-breadcrumb-item>
  </el-breadcrumb>
</template>

<script setup lang="ts">
import { useRoute } from "vue-router"
import useLayOutSettingStore from "@/store/modules/setting"

// 控制菜单折叠图标
let settingStore = useLayOutSettingStore()
// 路由对象
let $route = useRoute()

const changeIcon = () => {
  settingStore.fold = !settingStore.fold
}
</script>

<script lang="ts">
export default {
  name: "Breadcrumb",
}
</script>

<style scoped></style>
