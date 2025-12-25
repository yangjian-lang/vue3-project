import { createApp } from "vue"
import App from "./App.vue"
// svg插件需要配置代码
import "virtual:svg-icons-register"

import gloalComponent from "@/components"

// 引入模板全局样式
import "@/styles/index.scss"
// 引入element全局样式
import "element-plus/dist/index.css"
import route from "@/router/index"
import pinia from "@/store/index"
import "@/permisstion"

// element暗黑模式
import "element-plus/theme-chalk/dark/css-vars.css"

import { isHasButton } from "@/directive/has"

const app = createApp(App)
// 安装自定义插件
app.use(gloalComponent)
app.use(route)
app.use(pinia)
isHasButton(app)
app.mount("#app")
