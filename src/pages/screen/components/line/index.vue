<template>
  <div class="box">
    <div class="title">
      <p>未来七天趋势</p>
      <img src="../../images/dataScreen-title.png" alt="" />
    </div>
    <div class="charts" ref="line"></div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, onMounted } from "vue"
import * as echarts from "echarts"

let line = ref()
let option = reactive({
  tooltip: {
    trigger: "axis",
    axisPointer: {
      type: "cross",
      label: {
        backgroundColor: "#6a7985",
      },
    },
  },
  xAxis: {
    type: "category",
    boundaryGap: false, // 两边不留白
    splitLine: {
      show: false,
    },
    data: ["周一", "周二", "周三", "周四", "周五", "周六", "周七"],
  },
  yAxis: {
    type: "value",
    splitLine: {
      show: false, // 不显示所有轴线
    },
    axisLine: {
      show: true, // 显示边上轴线
    },
    axisTick: {
      show: true, // 显示轴线上的刻度
    },
  },
  series: [
    {
      type: "line",
      data: [0, 2000, 500, 2150, 105, 2595, 18],
      smooth: true, // 平滑曲线
      lineStyle: {
        width: 0,
      },
      showSymbol: false,
      areaStyle: {
        opacity: 0.8,
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          {
            offset: 0,
            color: "#29fcff",
          },
          {
            offset: 1,
            color: "rgb(17,20,78)",
          },
        ]),
      },
    },
  ],
  grid: {
    top: 20,
    left: 40,
    bottom: 80,
    right: 20,
  },
})

onMounted(() => {
  let mycharts = echarts.init(line.value)
  mycharts.setOption(option)
})
</script>

<style scoped lang="scss">
.box {
  background: url(../../images/dataScreen-main-lb.png) no-repeat;
  background-size: cover;

  .title {
    margin-left: 20px;

    p {
      color: white;
      font-size: 20px;
    }
  }

  .charts {
    width: 100%;
    height: 100%;
    // background-color: rgba(255, 0, 0, 0.233);
  }
}
</style>
