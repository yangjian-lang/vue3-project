<template>
  <!-- svg：图标外层容器节点，内部需要与use标签结合使用 -->
  <svg :style="{ width, height }">
    <!-- xlink:href 执行用哪一个图标，属性值务必 #icon-图标名字 -->
    <!-- use标签 fill 属性可以设置图标颜色 -->
    <use :xlink:href="prefix + name" :fill="color"></use>
  </svg>
</template>

<script setup lang="ts">
// 父组件传递的参数
defineProps({
  // xlink:href 属性值前缀
  prefix: {
    type: String,
    default: "#icon-",
  },
  name: {
    type: String,
  },
  // 接收父组件传递的颜色
  color: {
    type: String,
    default: "",
  },
  width: {
    type: String,
    default: "12px",
  },
  height: {
    type: String,
    default: "12px",
  },
})
</script>

<style scoped></style>
