<template>
  <div class="box">
    <div class="title">
      <p>战力分析</p>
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
  textStyle: {
    fontSize: 15,
  },
  radar: {
    shape: "circle", // 外环的形状（圆形/多边形）
    splitNumber: 5, // 外环圈数
    indicator: [
      // 每项指标的最大值设置
      { name: "冲动消费", max: 6500 },
      { name: "理性消费", max: 16000 },
      { name: "要面子", max: 30000 },
      { name: "不必要消费", max: 38000 },
      { name: "适当消费", max: 52000 },
      { name: "消费量", max: 25000 },
    ],
    splitLine: {
      // 外环分割线样式
      lineStyle: {
        color: "#45BCE4",
        type: "dashed",
      },
    },
    splitArea: {
      show: false,
    },
    axisLine: {
      // 坐标轴线样式设置
      lineStyle: {
        color: "#45BCE4",
      },
    },
  },
  series: [
    {
      // name: 'Budget vs spending',
      type: "radar",
      data: [
        {
          value: [4200, 3000, 20000, 35000, 50000, 18000],
          name: "Allocated Budget",
          itemStyle: {
            // 多边形线颜色
            color: "#47EB99",
          },
          areaStyle: {
            opacity: 0.5,
          },
        },
        {
          value: [5000, 14000, 28000, 26000, 42000, 21000],
          name: "Actual Spending",
          itemStyle: {
            color: "#47EAEB",
          },
          areaStyle: {
            opacity: 0.5,
          },
        },
      ],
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
