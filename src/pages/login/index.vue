<template>
  <div class="login_container">
    <el-row>
      <el-col :span="12" :xs="0"></el-col>
      <el-col :span="12" :xs="24">
        <el-form
          ref="ruleLoginFrom"
          class="login_from"
          :model="loginFrom"
          :rules="rules"
        >
          <h1>HELLO</h1>
          <h2>欢迎来到新晨甄选</h2>
          <el-form-item prop="username" label="">
            <el-input
              v-model="loginFrom.username"
              placeholder="账户"
              :prefix-icon="User"
            ></el-input>
          </el-form-item>
          <el-form-item prop="password" label="">
            <el-input
              v-model="loginFrom.password"
              show-password
              type="password"
              placeholder="密码"
              :prefix-icon="Lock"
            ></el-input>
          </el-form-item>
          <el-form-item label="">
            <el-button
              @click="login"
              class="login_button"
              type="primary"
              size="default"
            >
              登录
            </el-button>
          </el-form-item>
        </el-form>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { useRouter, useRoute } from "vue-router"
import { ElNotification } from "element-plus"
import { reactive, ref } from "vue"
import useUserStore from "@/store/modules/user"
import { User, Lock } from "@element-plus/icons-vue"
import { getTime } from "@/utils/time"

let userStore = useUserStore()
let $router = useRouter()
let $route = useRoute()
let loginFrom = reactive({ username: "admin", password: "111111" })
let ruleLoginFrom = ref()

// 登录按钮
const login = async () => {
  // 先效验通过再发请求
  await ruleLoginFrom.value.validate()

  try {
    await userStore.userLogin(loginFrom)
    let redirect: any = $route.query.redirect
    $router.push({ path: redirect || "/" })
    ElNotification({
      title: getTime(),
      message: "登录成功",
      type: "success",
    })
  } catch (error) {
    ElNotification({
      message: (error as Error).message,
      type: "error",
    })
  }
}

// 规则函数
// rule: 效验规则对象
// value： 表单元素文本内容
// 函数：如果符合条件callback放行通过，否则：就需注入错误提示信息
const validateUsername1 = (_rule: any, value: any, callback: any) => {
  if (value.length >= 5) {
    callback()
  } else {
    callback(new Error("账号长度至少5位"))
  }
}
// required: 此字段必须校验
// message: 错误信息提示
// trigger： 效验触发条件
const rules = reactive({
  username: [{ trigger: "blur", validator: validateUsername1 }],
  password: [
    {
      required: true,
      min: 3,
      max: 20,
      message: "密码长度3-20位",
      trigger: "blur",
    },
  ],
})
</script>

<style scoped lang="scss">
.login_container {
  width: 100%;
  height: 100vh;
  background: url("@/assets/images/background.jpg") no-repeat;
  background-size: cover;

  .login_from {
    position: relative;
    top: 30vh;
    width: 80%;
    padding: 0.5rem;
    background: url("@/assets/images/login_form.png");

    h1 {
      font-size: 3rem;
      color: rgb(255, 255, 255);
      margin: 0.5rem 0 0.5rem 0;
    }

    h2 {
      font-size: 1rem;
      color: rgb(255, 255, 255);
      margin: 0.8rem 0 0.8rem 0;
    }

    .login_button {
      width: 100%;
    }
  }
}
</style>
