<script setup>
import { ref, defineProps, onBeforeMount } from 'vue'
import { useUserResumeInfoStore } from '@/stores'

// eslint-disable-next-line no-unused-vars
const props = defineProps({
  item: Object
})

const userStore = useUserResumeInfoStore()
const moduleForm = ref({})

onBeforeMount(() => {
  moduleForm.value = { ...userStore.userResumeInfo }
})

const dialogVisible1 = ref(false)
const dialogVisible2 = ref(false)
const dialogVisible3 = ref(false)
const handleClick = (item) => {
  const loading = ElLoading.service()
  setTimeout(() => {
    const itemForm = moduleForm.value[item.title]
    if (itemForm && '1' === itemForm.type) {
      dialogVisible1.value = true
      loading.close()
    } else if (itemForm && '0' === itemForm.type) {
      dialogVisible2.value = true
      loading.close()
    } else if ('2' === itemForm.type) {
      dialogVisible3.value = true
      loading.close()
      ElMessage.info('功能开发中...')
    }
  }, 1000)
}

const onSubmit = () => {
  userStore.updateUserResumeInfo(moduleForm.value)
  ElMessage.success('信息已更新')
  dialogVisible1.value = false
  dialogVisible2.value = false
}
const onDelete = (item) => {
  // 检查 moduleForm[item.title] 是否存在，以防出现引用错误
  if (moduleForm.value[item.title]) {
    // 为每个属性设置为空值或初始值
    Object.keys(moduleForm.value[item.title]).forEach((key) => {
      if (typeof moduleForm.value[item.title][key] === 'string') {
        // 对于字符串类型的属性，设置为空字符串
        moduleForm.value[item.title][key] = ''
      } else if (Array.isArray(moduleForm.value[item.title][key])) {
        // 如果是数组类型的属性，设置为空数组
        moduleForm.value[item.title][key] = []
      } else {
        // 对于其他类型的属性，你可能需要根据实际情况来设置适当的初始值
        // 例如日期选择器可能需要设置为null或空字符串等
        moduleForm.value[item.title][key] = null
      }
    })
  }
}
</script>

<template>
  <el-col :span="8" @click="handleClick(item)">
    <el-card class="smallModule" :body-style="{ padding: 0 }" shadow="never">
      <slot>+{{ item.name }}</slot>
    </el-card>
  </el-col>

  <!-- 第一种 -->
  <el-dialog
    :show-close="true"
    width="95%"
    v-model="dialogVisible1"
    :title="item.name"
  >
    <el-form :model="moduleForm" label-width="70px" style="width: 100%">
      <!-- 经历时间 -->
      <el-form-item v-if="item.experience" :label="item.experience">
        <el-col :span="11">
          <el-date-picker
            v-model="moduleForm[item.title].date1"
            type="date"
            placeholder="选择时间"
            style="width: 100%"
          />
        </el-col>
        <el-col :span="2" class="text-center">
          <span style="text-align: center; display: block"> - </span>
        </el-col>
        <el-col :span="11">
          <el-date-picker
            v-model="moduleForm[item.title].date2"
            type="date"
            placeholder="选择时间"
            style="width: 100%"
          />
        </el-col>
      </el-form-item>
      <!-- 选择 -->
      <el-form-item v-if="item.chooseSelect" :label="item.chooseSelect">
        <el-select
          v-model="moduleForm[item.title].chooseSelect"
          placeholder="请选择"
        >
          <el-option
            v-for="content in item.chooseSelectList"
            :key="content"
            :label="content"
            :value="content"
          />
        </el-select>
      </el-form-item>
      <!-- 填空1 -->
      <el-form-item v-if="item.labelFirst" :label="item.labelFirst">
        <el-input
          v-model="moduleForm[item.title].labelFirst"
          placeholder="请输入"
        />
      </el-form-item>
      <!-- 填空2 -->
      <el-form-item v-if="item.labelSecond" :label="item.labelSecond">
        <el-input
          v-model="moduleForm[item.title].labelSecond"
          placeholder="请输入"
        />
      </el-form-item>
      <!-- 描述 -->
      <el-form-item v-if="item.description" :label="item.description">
        <el-input
          v-model="moduleForm[item.title].experienceDescription"
          type="textarea"
          placeholder="请输入"
        />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="onSubmit">保存</el-button>
        <el-button type="danger" @click="onDelete(item)">删除</el-button>
      </el-form-item>
    </el-form>
  </el-dialog>

  <!-- 第二种 -->
  <el-dialog
    :show-close="true"
    width="95%"
    v-model="dialogVisible2"
    :title="item.name"
  >
    <el-scrollbar height="300px">
      <el-form :model="moduleForm" label-width="90px" style="width: 100%">
        <template
          v-for="(value, key, index) in moduleForm[item.title]"
          :key="key"
        >
          <el-form-item
            v-if="
              key !== 'key' && (key !== 'type' || index !== 0) && index < 11
            "
            :label="item.name + index"
          >
            <el-input
              v-model="moduleForm[item.title][key]"
              placeholder="请输入"
            />
          </el-form-item>
        </template>

        <el-form-item>
          <el-button type="primary" @click="onSubmit">保存</el-button>
          <el-button type="danger" @click="onDelete(item)">删除</el-button>
        </el-form-item>
      </el-form>
    </el-scrollbar>
  </el-dialog>
</template>

<style scoped>
.smallModule {
  width: 80%;
  height: 50px;
  margin: 5px;
  padding: 5px;
  align-items: center;
  justify-content: center;
  text-align: center;
  display: flex;
  font-size: 15px;
  cursor: pointer; /* 增加鼠标指针变化，提高用户体验 */
}
</style>
