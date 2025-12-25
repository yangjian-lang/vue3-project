<template>
  <div class="top">
    <div class="left">
      <span @click="goHome" class="lbtn">首页</span>
    </div>
    <div class="center">
      <div class="title">智慧旅游可视化大数据平台</div>
    </div>
    <div class="right">
      <span class="rbtn">统计报告</span>
      <span class="time">当前时间：{{ time }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, onBeforeUnmount } from "vue"
import { useRouter } from "vue-router"

let $router = useRouter()
let time = ref("") // 当前时间
let timeDestroy = ref() // 组件销毁就要销毁时间定时器

// 首页回调按钮
const goHome = () => {
  $router.push({
    name: "layout",
  })
}

// 实时时间
function updateClock() {
  let now = new Date()
  let year = now.getFullYear()
  let month = now.getMonth() + 1
  let day = now.getDate()
  let hours = now.getHours()
  let minutes = now.getMinutes()
  let seconds = now.getSeconds()

  time.value =
    getChineseNum(year) +
    "年" +
    getChineseNum(month) +
    "月" +
    getChineseNum(day) +
    "日 " +
    getChineseNum(hours) +
    "时" +
    getChineseNum(minutes) +
    "分" +
    getChineseNum(seconds) +
    "秒"
}
function getChineseNum(num: number) {
  let chineseNums = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"]
  let chineseNumStr = ""

  if (num < 10) {
    chineseNumStr = chineseNums[num]
  } else {
    let numStr = num.toString()
    for (let i = 0; i < numStr.length; i++) {
      chineseNumStr += chineseNums[parseInt(numStr[i])]
    }
  }
  return chineseNumStr
}

onMounted(() => {
  timeDestroy.value = setInterval(updateClock, 1000)
})

onBeforeUnmount(() => {
  clearInterval(timeDestroy.value)
})
</script>

<style scoped>
.top {
  width: 100%;
  height: 40px;
  display: flex;

  .left {
    flex: 1;
    background: url(../../images/dataScreen-header-left-bg.png) no-repeat;
    background-size: cover;
    display: flex;
    justify-content: flex-end;

    .lbtn {
      width: 150px;
      height: 40px;
      background-size: 100% 100%;
      text-align: center;
      line-height: 40px;
      color: #29fcff;
      font-size: 20px;
      cursor: pointer;
      background: url(../../images/dataScreen-header-btn-bg-l.png) no-repeat;
    }
  }

  .center {
    flex: 2;
    width: 100%;
    height: 74px;
    background: url(../../images/dataScreen-header-center-bg.png) no-repeat;
    background-size: cover;
    line-height: 74px;
    color: #29fcff;
    font-size: 30px;
    text-align: center;
  }

  .right {
    flex: 1;
    background: url(../../images/dataScreen-header-right-bg.png) no-repeat;
    background-size: cover;
    display: flex;
    justify-content: space-between;
    align-items: center;

    .rbtn {
      width: 150px;
      height: 40px;
      background-size: 100% 100%;
      text-align: center;
      line-height: 40px;
      color: #29fcff;
      font-size: 20px;
      background: url(../../images/dataScreen-header-btn-bg-r.png) no-repeat;
    }

    .time {
      margin-right: 30px;
      height: 40px;
      text-align: center;
      line-height: 40px;
      color: #29fcff;
      font-size: 15px;
    }
  }
}
</style>
