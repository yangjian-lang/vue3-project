<template>
  <div class="box">
    <div class="title">
      <p>年度游客量对比</p>
      <img src="../../images/dataScreen-title.png" alt="" />
    </div>
    <div class="charts" ref="charts"></div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, onMounted } from "vue"
import * as echarts from "echarts"

let charts = ref()
let option = reactive({
  grid: {
    left: "8%",
    right: "5%",
    bottom: 10,
    top: 30,
    containLabel: true,
  },
  tooltip: {
    trigger: "axis",
  },
  xAxis: {
    show: false,
  },
  yAxis: [
    {
      type: "category",
      inverse: true,
      axisLabel: {
        show: true,
        // textStyle: {
        color: "#2a77ea",
        fontSize: "16",
        // },
      },
      splitLine: {
        show: false,
      },
      axisTick: {
        show: false,
      },
      axisLine: {
        show: false,
      },
      data: ["2022", "2025", "2024", "2021", "2023", "2021"],
    },
  ],
  series: [
    {
      name: "年度排名",
      type: "bar",
      zlevel: 1,
      label: {
        show: true,
        position: "right", // 位置
        color: "#00c0fa",
        fontSize: 14,
        distance: 10, // 距离
        // formatter: '{c}%' // 这里是数据展示的时候显示的数据
      }, // 柱子上方的数值
      itemStyle: {
        // normal: {
        borderRadius: 0,
        color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
          {
            offset: 0,
            color: "#2a77ea",
          },
          {
            offset: 1,
            color: "#00c0fa",
          },
        ]),
        // },
      },
      barWidth: 20,
      data: [270, 189, 157, 112, 89, 78],
    },
  ],
})

onMounted(() => {
  let mycharts = echarts.init(charts.value)
  mycharts.setOption(option)
})
</script>

<style scoped lang="scss">
.box {
  width: 100%;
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

  .charts {
    height: calc(100% - 40px);
    width: 100%;
  }
}
</style>
