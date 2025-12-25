<template>
  <div class="tabbar">
    <div class="tabbar_left">
      <Breadcrumb></Breadcrumb>
    </div>
    <div class="tabbar_right">
      <Setting></Setting>
    </div>
  </div>
</template>

<script setup lang="ts">
import Breadcrumb from "./breadcrumb/index.vue"
import Setting from "./setting/index.vue"
</script>

<style scoped lang="scss">
.tabbar {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: space-between;
  background-image: linear-gradient(to right, rgb(215, 207, 207), white);

  .tabbar_left {
    display: flex;
    align-items: center;
  }

  .tabbar_right {
    margin-right: 0.8125rem;
    display: flex;
    align-items: center;
  }
}
</style>
