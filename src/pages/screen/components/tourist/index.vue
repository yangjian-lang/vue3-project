<template>
  <div class="box">
    <div class="top">
      <p class="title">实时游客统计</p>
      <p class="bg"></p>
      <p class="right">
        可预约总量
        <span>23234</span>
        人
      </p>
    </div>
    <div class="number">
      <span v-for="(item, index) in people" :key="index">{{ item }}</span>
    </div>
    <!-- echarts展示图形图标 -->
    <div class="charts" ref="charts">123</div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue"
import * as echarts from "echarts"
import { SVGRenderer } from "echarts/renderers"
import "echarts-liquidfill" // 水球图拓展插件

const svgRenderer: any = SVGRenderer
echarts.use([svgRenderer])

let people = ref("23234人")
let charts = ref()
let option = ref({
  title: {
    // text:'水球图'
  },
  xAxis: {},
  yAxis: {},
  series: [
    {
      type: "liquidFill",
      shape: "circle",
      radius: "80%",
      center: ["50%", "50%"],
      data: [0.6, 0.5, 0.1],
      // 球体配置
      outline: {
        borderDistance: 0,
        itemStyle: {
          borderWidth: 2,
          borderColor: "#3dfff6",
          shadowBlur: 20,
          shadowColor: "#12786f",
        },
      },
      color: ["rgba(50, 255, 238, .6)", "rgba(154, 255, 247, .6)"],
      backgroundStyle: {
        color: "transparent",
      },
      label: {
        show: true,
        color: "#12786f",
        insideColor: "#12786f",
        fontSize: 40,
        formatter: (params: any) => {
          return `${(params.value * 100).toFixed(0)}%\n {a|百分比}`
        },
        rich: {
          a: {
            fontSize: 24,
          },
        },
      },
    },
  ],
  // 直接占满
  grid: {
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  },
})

onMounted(() => {
  let mycharts = echarts.init(charts.value, null, { renderer: "svg" })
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

    .bg {
      width: 68px;
      height: 7px;
      background: url(../../images/dataScreen-title.png) no-repeat;
      background-size: cover;
      margin-top: 10px;
    }

    .right {
      float: right;
      color: white;
      font-size: 20px;

      span {
        color: yellow;
      }
    }
  }

  .number {
    margin-top: 30px;
    padding: 20px;
    display: flex;

    span {
      background: url(../../images/total.png) no-repeat;
      flex: 1;
      height: 40px;
      text-align: center;
      line-height: 40px;
      background-size: cover;
      color: #29fcff;
      font-size: 40px;
    }
  }

  .charts {
    height: 250px;
    width: 100%;
    // background-color:red;
  }
}
</style>
