<template>
  <div class="layout_container">
    <!-- 左侧菜单 -->
    <div class="layout_slider" :class="{ fold: LayOutSettingStore.fold }">
      <Logo></Logo>
      <!-- 展示菜单/滚动组件 -->
      <el-scrollbar class="scrollbar">
        <!-- 菜单组件 -->
        <el-menu
          :collapse="LayOutSettingStore.fold"
          :default-active="$route.path"
          background-color="#001529"
          text-color="white"
        >
          <!-- 根据路由动态生成菜单 -->
          <Menu :menuList="userStore.menuRoutes"></Menu>
        </el-menu>
      </el-scrollbar>
    </div>
    <!-- 顶部导航 -->
    <div class="layout_tabbar" :class="{ fold: LayOutSettingStore.fold }">
      <Tabbar></Tabbar>
    </div>
    <!-- 内容展示区域 -->
    <div class="layout_main" :class="{ fold: LayOutSettingStore.fold }">
      <template v-if="flag">
        <router-view></router-view>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from "vue-router"
import { watch, ref, nextTick } from "vue"
import Logo from "@/layout/logo/index.vue"
import Menu from "@/layout/menu/index.vue"
import Tabbar from "./tabbar/index.vue"
import useUserStore from "@/store/modules/user"
import useLayOutSettingStore from "@/store/modules/setting"

let userStore = useUserStore()
let LayOutSettingStore = useLayOutSettingStore()
let $route = useRoute()
// 控制组件重建销毁
let flag = ref(true)

// 监视仓库数据，刷新DOM
watch(
  () => LayOutSettingStore.refsh,
  () => {
    flag.value = false
    nextTick(() => {
      flag.value = true
    })
  },
)
</script>

<script lang="ts">
export default {
  name: "Layout",
}
</script>

<style scoped lang="scss">
.layout_container {
  width: 100%;
  height: 100vh;
  position: relative;

  .layout_slider {
    width: $base_menu_width;
    height: 100%;
    color: white;
    background: $base_menu_background;
    transition: all 0.5s;

    .scrollbar {
      height: calc(100% - $base_menu_logo_height - 20px);

      .el-menu {
        border-right: none;
      }
    }

    &.fold {
      width: 2.75rem;
    }
  }

  .layout_tabbar {
    position: fixed;
    top: 0;
    height: $base_tabbar_height;
    width: calc(100% - $base_menu_width);
    left: $base_menu_width;
    transition: all 0.5s;

    &.fold {
      width: calc(100% - 2.75rem);
      left: 2.75rem;
    }
  }

  .layout_main {
    position: absolute;
    width: calc(100% - $base_menu_width);
    padding: 1.25rem;
    height: calc(100vh - $base_tabbar_height);
    top: $base_tabbar_height;
    left: $base_menu_width;
    overflow: auto;
    transition: all 0.5s;

    &.fold {
      width: calc(100% - 2.75rem);
      left: 2.75rem;
    }
  }
}
</style>
