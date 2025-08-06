<script setup>
import { ref, computed } from 'vue'
import { useUserResumeInfoStore } from '@/stores'
import { identifyIDCardService } from '@/api/hehexinxi'

const userStore = useUserResumeInfoStore()
const visibleDrawer = ref(false)
const formModel = ref()

const open = async () => {
  visibleDrawer.value = true
  // 从仓库中加载数据到 formModel
  formModel.value = { ...userStore.userResumeInfo }
  console.log(formModel)
}

// 使用对象映射字段名到中文标签
const infoMap = ref({
  name: '姓名',
  gender: '性别',
  age: '年龄',
  phone: '电话号码',
  email: '邮箱',
  nation: '民族',
  nativePlace: '籍贯',
  livePlace: '现居地',
  politicalStatus: '政治面貌'
})

// 从第三个元素开始的infoMap子集
const slicedInfoMap = computed(() => {
  const entries = Object.entries(infoMap.value)
  const slicedEntries = entries.slice(3) // 从第三个元素开始
  return Object.fromEntries(slicedEntries)
})

// 定义确定和重置的逻辑
const confirm = () => {
  // 使用 updateUserResumeInfo 方法更新仓库中的数据
  userStore.updateUserResumeInfo(formModel.value)
  ElMessage.success('信息已更新！')
  visibleDrawer.value = false
}
const reset = () => {
  // 使用 clearUserResumeBasicInfo 方法重置仓库中的数据
  userStore.clearUserResumeBasicInfo()
  formModel.value = { ...userStore.userResumeInfo }
  ElMessage.success('信息已重置！')
}

// 身份证识别
const fileInput = ref(null)

const triggerFileInput = () => {
  fileInput.value.click()
}

const handleFileChange = async (event) => {
  const file = event.target.files[0]
  if (!file) return

  let loadingInstance = ElLoading.service({
    fullscreen: true,
    text: '正在上传...'
  })

  try {
    // 检查文件类型是否是图片
    if (!file.type.startsWith('image/')) {
      ElMessage.error('请选择图片文件！')
      throw new Error('请选择图片文件！')
    }

    const arrayBuffer = await readFileAsArrayBuffer(file)
    const itemList = await identifyIDCardService(arrayBuffer)

    itemList.forEach((item) => {
      switch (item.key) {
        case 'name':
          formModel.value['name'] = item.value
          break
        case 'sex':
          formModel.value['gender'] = item.value
          break
        case 'nationality':
          formModel.value['nation'] = item.value
          break
        case 'address':
          formModel.value['nativePlace'] = item.value.substring(0, 6)
          break
        // 其他处理逻辑...
      }
    })

    const idNumberItem = itemList.find((item) => item.key === 'id_number')
    if (idNumberItem) {
      const birthYear = parseInt(idNumberItem.value.substring(6, 10))
      const currentYear = new Date().getFullYear()
      formModel.value['age'] = currentYear - birthYear
    }
  } catch (error) {
    console.error('Error uploading file:', error)
  } finally {
    loadingInstance.close()
  }
}

const readFileAsArrayBuffer = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = (error) => reject(error)
    reader.readAsArrayBuffer(file)
  })
}

// 创建一个隐藏的文件输入元素
const createFileInput = () => {
  const input = document.createElement('input')
  input.type = 'file'
  input.accept = 'image/*' // 只接受图片文件
  input.style.display = 'none'
  input.addEventListener('change', handleFileChange)
  document.body.appendChild(input)
  return input
}

// 初始化隐藏的文件输入元素
fileInput.value = createFileInput()

defineExpose({ open })
</script>

<template>
  <el-drawer
    v-model="visibleDrawer"
    title="个人基本信息"
    direction="ttb"
    size="60%"
  >
    <el-form :model="formModel" label-width="70px">
      <el-form-item>
        <el-button type="success" @click="triggerFileInput">
          身份证一键识别导入
        </el-button>
        <input
          type="file"
          @change="handleFileChange"
          style="display: none"
          ref="fileInput"
        />
      </el-form-item>
      <el-form-item label="姓名">
        <el-input v-model="formModel['name']"></el-input>
      </el-form-item>
      <el-row>
        <el-col :span="12">
          <el-form-item label="性别">
            <el-input v-model="formModel['gender']"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="年龄">
            <el-input v-model="formModel['age']"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-form-item
        v-for="(label, key) in slicedInfoMap"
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
