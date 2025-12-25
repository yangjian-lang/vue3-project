<template>
  404
  <el-button @click="goHome">回到首页</el-button>
</template>

<script setup lang="ts">
import { useRouter } from "vue-router"

let $router = useRouter()

const goHome = () => {
  $router.push({
    path: "/home",
  })
}
</script>

<style scoped></style>
