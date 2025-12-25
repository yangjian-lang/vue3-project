<template>
  <div class="box">
    <div class="title">
      <p>男女比例</p>
      <img src="../../images/dataScreen-title.png" alt="" />
    </div>
    <div class="sex">
      <div class="man">
        <p>男士</p>
        <img src="../../images/man.png" alt="" />
      </div>
      <div class="women">
        <p>女士</p>
        <img src="../../images/woman.png" alt="" />
      </div>
    </div>
    <div class="rate">
      <p>男士69%</p>
      <p>女士41%</p>
    </div>
    <div class="echarts" ref="charts"></div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue"
import * as echarts from "echarts"

let charts = ref()
let option = ref({
  xAxis: {
    show: false,
    min: 10,
    max: 100,
  },
  yAxis: {
    show: false,
    type: "category",
  },
  series: [
    {
      type: "bar",
      data: [69],
      barWidth: "20px",
      z: 100, // 层级
      itemStyle: {
        color: "#007AFF",
        borderRadius: 20,
      },
    },
    {
      type: "bar",
      data: [100],
      barWidth: 20,
      barGap: "-100%", // 向上移
      itemStyle: {
        color: "#FF4B7A",
        borderRadius: 20,
      },
    },
  ],
  grid: {
    top: 0,
    left: 70,
    bottom: 0,
    right: 70,
  },
})

onMounted(() => {
  let mycharts = echarts.init(charts.value)
  mycharts.setOption(option.value)
})
</script>

<style scoped lang="scss">
.box {
  width: 100%;
  height: 235px;
  background: url(../../images/dataScreen-main-lb.png) no-repeat;
  background-size: cover;
  margin: 10px 0;
  .title {
    margin-left: 20px;
    p {
      color: white;
      font-size: 20px;
    }
  }
  .sex {
    display: flex;
    justify-content: center;
    margin-top: 30px;
    .man {
      margin: 10px 20px;
      width: 111px;
      height: 115px;
      display: flex;
      flex-direction: column;
      align-items: center;
      background: url(../../images/man-bg.png) no-repeat;
      p {
        color: white;
        font-size: 20px;
        margin-bottom: 20px;
      }
    }
    .women {
      margin: 10px 20px;
      width: 111px;
      height: 115px;
      display: flex;
      flex-direction: column;
      align-items: center;
      background: url(../../images/woman-bg.png) no-repeat;
      p {
        color: white;
        font-size: 20px;
        margin-bottom: 20px;
      }
    }
  }
  .rate {
    display: flex;
    font-size: 20px;
    justify-content: space-around;
    color: white;
  }
  .echarts {
    height: 60px;
    // background-color: rgba(255, 0, 0, 0.148);
  }
}
</style>
