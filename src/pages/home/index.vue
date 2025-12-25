<template>
  <el-card>
    <div class="box">
      <img :src="useStore.avatar" alt="" />
      <div class="bottom">
        <h3>{{ getTime() }}{{ useStore.username }}</h3>
        <p>甄选平台</p>
      </div>
    </div>
  </el-card>
  <div class="bottom">
    <svg-icon name="welcome" height="400px" width="400px"></svg-icon>
  </div>
</template>

<script setup lang="ts">
import useUserStore from "@/store/modules/user"
import { getTime } from "@/utils/time"

let useStore = useUserStore()
</script>

<style scoped lang="scss">
.box {
  display: flex;

  img {
    width: 150px;
    height: 150px;
    border-radius: 50%;
  }

  .bottom {
    margin: 15px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;

    h3 {
      font-size: 50px;
      font-weight: 20px;
    }

    p {
      font-style: italic;
      color: pink;
    }
  }
}

.bottom {
  display: flex;
  justify-content: center;
}
</style>
