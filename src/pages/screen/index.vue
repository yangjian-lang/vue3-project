<template>
  <div class="container">
    <div class="screen" ref="screen">
      <div class="top">
        <Top></Top>
      </div>
      <div class="bottom">
        <div class="left">
          <Tourist class="tourist"></Tourist>
          <Sex class="sex"></Sex>
          <Age class="age"></Age>
        </div>
        <div class="center">
          <Map class="map"></Map>
          <Line class="line"></Line>
        </div>
        <div class="right">
          <Couter class="couter"></Couter>
          <Rank class="rank"></Rank>
          <Year class="year"></Year>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue"
import Top from "./components/top/index.vue"
import Age from "./components/age/index.vue"
import Sex from "./components/sex/index.vue"
import Tourist from "./components/tourist/index.vue"
import Line from "./components/line/index.vue"
import Map from "./components/map/index.vue"
import Couter from "./components/couter/index.vue"
import Rank from "./components/rank/index.vue"
import Year from "./components/year/index.vue"

let screen = ref()

const getScale = (w = 1920, h = 1080) => {
  const ww = window.innerWidth / w
  const wh = window.innerHeight / h
  return ww < wh ? ww : wh
}
window.onresize = () => {
  screen.value.style.transform = `scale(${getScale()}) translate(-50%,-50%)`
}

onMounted(() => {
  screen.value.style.transform = `scale(${getScale()}) translate(-50%,-50%)`
})
</script>

<style scoped lang="scss">
.container {
  width: 100vw;
  height: 100vh;
  background: url(./images/bg.png) no-repeat;
  background-size: cover;

  .screen {
    width: 1920px;
    height: 1080px;
    position: fixed;
    // background-color: red;
    left: 50%;
    top: 50%;
    transform-origin: left top;
    .top {
      width: 100%;
      height: 40px;
      // background-color: rgba(0, 255, 255, 0.473);
    }
    .bottom {
      display: flex;
      .left {
        flex: 1;
        height: 1040px;
        // background-color: red;
        display: flex;
        flex-direction: column;
        .tourist {
          flex: 1.5;
          // background-color: red;
        }
        .sex {
          flex: 1;
          // background-color: yellow;
        }
        .age {
          flex: 1;
          // background-color: green;
        }
      }
      .right {
        flex: 1;
        display: flex;
        height: 1040px;
        flex-direction: column;
        .couter {
          flex: 1.5;
          // background-color: green;
        }
        .rank {
          flex: 1;
          // background-color: yellow;
        }
        .year {
          flex: 1;
          // background-color: pink;
        }
      }
      .center {
        flex: 2;
        display: flex;
        flex-direction: column;
        padding: 50px 20px 3px 20px;
        .map {
          flex: 5;
          // background-color: red;
        }
        .line {
          flex: 2;
          // background-color: yellow;
        }
      }
    }
  }
}
</style>
