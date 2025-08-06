<script setup>
import { ref } from 'vue'
import { useUserResumeInfoStore } from '@/stores'
import ServerAPI from '@/utils/ServerAPI'

const userStore = useUserResumeInfoStore()
const visibleDrawer = ref(false)
const formModel = ref()
let ai_optimization_loading = ref(false)

const open = async () => {
  visibleDrawer.value = true
  // 从仓库中加载数据到 formModel
  formModel.value = { ...userStore.userResumeInfo }
}

// 使用对象映射字段名到中文标签
const infoMap = ref({
  selfAssessment: '自我评价'
})

// 定义确定和重置的逻辑
const confirm = () => {
  // 使用 updateUserResumeInfo 方法更新仓库中的数据
  userStore.updateUserResumeInfo(formModel.value)
  ElMessage.success('信息已更新！')
  visibleDrawer.value = false
}
const reset = () => {
  // 使用 clearUserResumeSelfAssessment 方法重置仓库中的数据
  userStore.clearUserResumeSelfAssessment()
  formModel.value = { ...userStore.userResumeInfo }
  ElMessage.success('信息已重置！')
}

// AI优化
const AIOptimization = async () => {
  ai_optimization_loading.value = true
  let res = await ServerAPI.async_postRequest('OptimizeResume', {
    content: formModel.value.selfAssessment
  })
  if (res.code == 200) {
    // 请求成功
    formModel.value.selfAssessment = res.data
    ElMessage.success('AI优化成功！')
    ai_optimization_loading.value = false
  } else {
    // 请求失败
    ElMessage.error('请求失败，请稍后再试')
    ai_optimization_loading.value = false
  }
}
defineExpose({ open })
</script>

<template>
  <el-drawer
    v-model="visibleDrawer"
    title="个人评价"
    direction="ttb"
    size="50%"
  >
    <el-form :model="formModel" label-width="70px">
      <el-form-item
        v-for="(label, key) in infoMap"
        :key="key"
        :label="label"
        :prop="key"
      >
        <el-input
          v-model="formModel[key]"
          :autosize="{ minRows: 7, maxRows: 7 }"
          type="textarea"
          placeholder="请输入您的自我评价"
        />
      </el-form-item>
    </el-form>
    <div style="text-align: right; margin-top: 20px">
      <el-button
        @click="AIOptimization"
        type="success"
        :loading="ai_optimization_loading"
        >{{ ai_optimization_loading ? '优化中' : 'AI优化' }}</el-button
      >
      <el-button @click="confirm" type="primary">确定</el-button>
      <el-popconfirm title="您确定要重置吗" @confirm="reset">
        <template #reference>
          <el-button type="warning">重置</el-button>
        </template>
      </el-popconfirm>
    </div>
  </el-drawer>
</template>
