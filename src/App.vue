<template>
  <el-config-provider :locale="zhCn">
    <router-view></router-view>
  </el-config-provider>
</template>

<script setup lang="ts">
import { ElConfigProvider } from "element-plus"
// 下面代码意思是忽略当前文件ts类型的检测，否则打包出错
// @ts-ignore
import zhCn from "element-plus/dist/locale/zh-cn.mjs"
</script>

<style scoped lang="scss"></style>
