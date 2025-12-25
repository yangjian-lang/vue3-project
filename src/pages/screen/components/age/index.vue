<template>
  <div class="box">
    <div class="top">
      <p class="title">年龄比例</p>
      <img src="../../images/dataScreen-title.png" alt="" />
    </div>
    <div class="charts" ref="charts"></div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue"
import * as echarts from "echarts"

let charts = ref()
let option = ref({
  tooltip: {
    trigger: "item",
  },
  legend: {
    top: 40,
    right: 10,
    orient: "vertical",
    textStyle: {
      color: "white",
      fontSize: 18,
    },
  },
  series: [
    {
      type: "pie",
      roseType: "area",
      radius: ["40%", "70%"],
      center: ["40%", "50%"],
      avoidLabelOverlap: false,
      itemStyle: {
        borderRadius: 10,
      },
      label: {
        show: false,
        position: "inner",
      },
      labelLine: {
        show: false,
      },
      data: [
        { value: 1048, name: "Search Engine" },
        { value: 735, name: "Direct" },
        { value: 580, name: "Email" },
        { value: 484, name: "Union Ads" },
        { value: 300, name: "Video Ads" },
      ],
    },
  ],
  grid: {
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  },
})

onMounted(() => {
  let mycharts = echarts.init(charts.value)
  mycharts.setOption(option.value)
})
</script>

<style scoped lang="scss">
.box {
  background: url(../../images/dataScreen-main-lb.png) no-repeat;
  background-size: cover;
  margin: 10px 0;

  .top {
    margin-left: 20px;

    .title {
      color: white;
      font-size: 20px;
    }
  }
  .charts {
    width: 100%;
    height: 100%;
  }
}
</style>
