<template>
  <el-card class="box-card">
    <el-button
      @click="addTrademark"
      type="primary"
      icon="Plus"
      v-has="`btn.Trademark.add`"
    >
      添加品牌
    </el-button>
    <!-- 
            table
                ---border：设置表格纵向是否有边框
            table-column
                ---width： 设置这列宽度
                ---label： 设置列表标题
                ---align:  设置文字对齐方式
         -->
    <el-table :data="trademarkArr" style="margin: 10px 0px" border>
      <el-table-column
        type="index"
        label="序号"
        width="80px"
        align="center"
      ></el-table-column>
      <el-table-column label="品牌名称">
        <template #="{ row }">
          {{ row.tmName }}
        </template>
      </el-table-column>
      <el-table-column label="品牌LOGO">
        <template #="{ row }">
          <el-image
            style="width: 100px; height: 100px"
            :src="row.logoUrl"
          ></el-image>
        </template>
      </el-table-column>
      <el-table-column label="品牌操作">
        <template #="{ row }">
          <el-button
            @click="updateTrademark(row)"
            type="warning"
            icon="Edit"
          ></el-button>
          <el-popconfirm
            @confirm="removeTrademark(row.id)"
            width="250px"
            icon="delete"
            :title="`你确定要删除${row.tmName}?`"
          >
            <template #reference>
              <el-button type="danger" icon="Delete"></el-button>
            </template>
          </el-popconfirm>
        </template>
      </el-table-column>
    </el-table>
    <!-- 分页器
                pagination
                    v-model:current-page：设置分页器当前页码
                    v-model:page-size：   设置每一个展示数据条数
                    page-sizes：          设置下拉菜单数据
                    background：          设置按钮背景色
                    layout：              设置6个子组件布局
            -->
    <div class="demo-pagination-block">
      <div class="demonstration"></div>
      <el-pagination
        v-model:current-page="pageNo"
        v-model:page-size="limit"
        :page-sizes="[3, 5, 7, 9]"
        @size-change="sizeChange"
        @current-change="changePageNo"
        :background="true"
        layout="prev, pager, next, jumper,->,total, sizes"
        :total="total"
      />
    </div>
  </el-card>
  <!-- 对话框
        v-model：用户控制对话框的显示与隐藏
        title：标题
    -->
  <el-dialog
    v-model="dialogFormVisible"
    :title="trademarkParams.id ? '修改品牌' : '添加品牌'"
  >
    <el-form
      ref="formRef"
      style="width: 80%"
      :model="trademarkParams"
      :rules="rules"
    >
      <el-form-item prop="tmName" label="品牌名称" label-width="100px">
        <el-input
          v-model="trademarkParams.tmName"
          placeholder="请输入品牌名称"
        ></el-input>
      </el-form-item>
      <el-form-item prop="logoUrl" label="品牌LOGO" label-width="100px">
        <!-- 
                    upload组件属性
                        action：图片上传路径书写成 /api,代理服务器才知道发送请求
                        show-file-list：是否显示已上传文件列表
                        :before-upload：图片上传之前的钩子
                 -->
        <el-upload
          class="avatar-uploader"
          action="/api/admin/product/fileUpload"
          :show-file-list="false"
          :before-upload="beforeAvatarUpload"
          :on-success="handleAvatarSuccess"
        >
          <img
            v-if="trademarkParams.logoUrl"
            :src="trademarkParams.logoUrl"
            class="avatar"
          />
          <el-icon v-else class="avatar-uploader-icon">
            <Plus />
          </el-icon>
        </el-upload>
      </el-form-item>
    </el-form>
    <!-- 具名插槽：footer -->
    <template #footer>
      <el-button type="primary" @click="cancel">取消</el-button>
      <el-button type="primary" @click="confirm">确定</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ElMessage } from "element-plus"
import { ref, onMounted, reactive, nextTick } from "vue"
import type { UploadProps } from "element-plus"
import {
  reqHasTrademark,
  reqAddOrUpdateTrademark,
  reqDeleteTrademark,
} from "@/api/product/trademark/index"
import {
  Records,
  TrademarkResponseData,
  Trademark,
} from "@/api/product/trademark/type"

let pageNo = ref(1) // 当前页码
let limit = ref(3) // 每页展示多少跳数据
let total = ref(0) //  品牌总数
let trademarkArr = ref<Records>([]) // 储存品牌数据
let dialogFormVisible = ref(false) //  对话框显示与隐藏
let trademarkParams = reactive<Trademark>({
  tmName: "",
  id: undefined,
  logoUrl: "",
}) //  收集新增品牌数据
let formRef = ref() // 表单实例

const getHasTrademark = async () => {
  let result: TrademarkResponseData = await reqHasTrademark(
    pageNo.value,
    limit.value,
  )
  if (result.code == 200) {
    total.value = result.data.total
    trademarkArr.value = result.data.records
  }
}
// 页码发生变化触发
const changePageNo = () => {
  getHasTrademark()
}
// 下拉菜单发生变化触发
const sizeChange = () => {
  // 当前每一页数据量发生变化时，当前页码归一
  pageNo.value = 1
  getHasTrademark()
}
// 添加品牌
const addTrademark = () => {
  trademarkParams.logoUrl = ""
  trademarkParams.tmName = ""
  trademarkParams.id = undefined
  dialogFormVisible.value = true

  // 等响应式响应出 el-form 后再清除校验信息
  nextTick(() => {
    formRef.value.clearValidate("tmName")
    formRef.value.clearValidate("logoUrl")
  })
}
// 修改品牌
const updateTrademark = (row: Trademark) => {
  dialogFormVisible.value = true
  Object.assign(trademarkParams, row)
  // trademarkParams.id = row.id
  // trademarkParams.logoUrl = row.logoUrl
  // trademarkParams.tmName = row.tmName

  nextTick(() => {
    formRef.value.clearValidate("tmName")
    formRef.value.clearValidate("logoUrl")
  })
}
// 删除品牌
const removeTrademark = async (id: number) => {
  let result = await reqDeleteTrademark(id)
  if (result.code == 200) {
    getHasTrademark()
    ElMessage({
      type: "success",
      message: "删除成功",
    })
  } else {
    ElMessage({
      type: "error",
      message: "删除失败",
    })
  }
}
// 取消对话框
const cancel = () => {
  dialogFormVisible.value = false
}
// 确定对话框
const confirm = async () => {
  await formRef.value.validate()
  let result = await reqAddOrUpdateTrademark(trademarkParams)

  if (
    result.code == 200 &&
    trademarkParams.logoUrl != "" &&
    trademarkParams.tmName != ""
  ) {
    dialogFormVisible.value = false
    ElMessage({
      type: "success",
      message: `${trademarkParams.id ? "修改品牌成功" : "添加品牌成功"}`,
    })
    getHasTrademark()
  } else {
    ElMessage({
      type: "error",
      message: `${trademarkParams.id ? "修改品牌失败" : "添加品牌失败"}`,
    })
    dialogFormVisible.value = false
  }
}
// 图片上传之前的钩子
const beforeAvatarUpload: UploadProps["beforeUpload"] = (rawFile) => {
  if (
    rawFile.type == "image/jpeg" ||
    rawFile.type == "image/png" ||
    rawFile.type == "image/gif"
  ) {
    if (rawFile.size / 1024 / 1024 < 4) {
      return true
    } else {
      ElMessage({
        type: "error",
        message: "上传文件的大小不对",
      })
      return false
    }
  } else {
    ElMessage({
      type: "error",
      message: "上传文件的格式不对",
    })
    return false
  }
}
// 图片上传成功的钩子
const handleAvatarSuccess: UploadProps["onSuccess"] = (response) => {
  // response: 此次上传图片post请求服务器返回的数据
  trademarkParams.logoUrl = response.data
  // 清除对应图片校验结果
  formRef.value.clearValidate("logoUrl")
}
// 声明自定义校验规则
const validatortmName = (_rule: any, value: any, callback: any) => {
  // 去掉空格后的长度
  if (value.trim().length >= 2) {
    callback()
  } else {
    callback(new Error("品牌名称位数应大于2"))
  }
}
const validatortLogoUrl = (_rule: any, value: any, callback: any) => {
  if (value) {
    callback()
  } else {
    callback(new Error("品牌LOGO错误"))
  }
}
// 校验规则
const rules = {
  tmName: [{ required: true, trigger: "blur", validator: validatortmName }],
  logoUrl: [
    { required: true, trigger: "change", validator: validatortLogoUrl },
  ],
}

onMounted(() => {
  getHasTrademark()
})
</script>

<style scoped>
.avatar-uploader .avatar {
  width: 178px;
  height: 178px;
  display: block;
}
</style>

<style>
.avatar-uploader .el-upload {
  border: 1px dashed var(--el-border-color);
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: var(--el-transition-duration-fast);
}

.avatar-uploader .el-upload:hover {
  border-color: var(--el-color-primary);
}

.el-icon.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 178px;
  height: 178px;
  text-align: center;
}
</style>
