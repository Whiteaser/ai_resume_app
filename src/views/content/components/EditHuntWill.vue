<script setup>
import { ref } from 'vue'
import { useUserResumeInfoStore } from '@/stores'

const userStore = useUserResumeInfoStore()
const visibleDrawer = ref(false)
const formModel = ref()

const open = async () => {
  visibleDrawer.value = true
  // 从仓库中加载数据到 formModel
  formModel.value = { ...userStore.userResumeInfo }
}

// 使用对象映射字段名到中文标签
const infoMap = ref({
  willingCity: '意愿城市',
  willingJob: '意愿职位',
  willingSalary: '意愿薪资'
})

// 定义确定和重置的逻辑
const confirm = () => {
  // 使用 updateUserResumeInfo 方法更新仓库中的数据
  userStore.updateUserResumeInfo(formModel.value)
  ElMessage.success('信息已更新！')
  visibleDrawer.value = false
}
const reset = () => {
  // 使用 clearUserResumeHuntWill 方法重置仓库中的数据
  userStore.clearUserResumeHuntWill()
  formModel.value = { ...userStore.userResumeInfo }
  ElMessage.success('信息已重置！')
}

defineExpose({ open })
</script>

<template>
  <el-drawer
    v-model="visibleDrawer"
    title="求职意愿"
    direction="ttb"
    size="45%"
  >
    <el-form :model="formModel" label-width="70px">
      <el-form-item
        v-for="(label, key) in infoMap"
        :key="key"
        :label="label"
        :prop="key"
      >
        <el-input v-model="formModel[key]"></el-input>
      </el-form-item>
    </el-form>
    <div style="text-align: right; margin-top: 20px">
      <el-button @click="confirm" type="primary">确定</el-button>
      <el-popconfirm title="您确定要重置吗" @confirm="reset">
        <template #reference>
          <el-button type="warning">重置</el-button>
        </template>
      </el-popconfirm>
    </div>
  </el-drawer>
</template>
