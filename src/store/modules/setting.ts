// layout相关配置仓库
import { defineStore } from "pinia"

let useLayOutSettingStore = defineStore("useLayOutSettingStore", {
  state: () => {
    return {
      fold: false, // 折叠
      refsh: false, // 刷新
    }
  },
})

export default useLayOutSettingStore
