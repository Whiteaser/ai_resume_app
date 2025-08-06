<script setup>
import { defineProps } from 'vue'
import { ArrowLeft } from '@element-plus/icons-vue'
import { useRouter } from 'vue-router'
// 返回
const router = useRouter()
const onBack = () => {
  const currentPath = router.currentRoute.value.path
  if (currentPath.startsWith('/resumePreview')) {
    router.push('/resume')
  } else if (currentPath === '/resume') {
    router.push('/')
  } else {
    router.go(-1)
  }
}

// 接收父组件传递过来的pageTitle prop
// eslint-disable-next-line no-unused-vars
const props = defineProps({
  pageTitle: String
})
</script>

<template>
  <!-- 页头 -->
  <el-affix position="top" :offset="0">
    <el-page-header
      :content="pageTitle"
      title="返回"
      :icon="ArrowLeft"
      class="header"
      @back="onBack"
    >
      <template #content> </template>
    </el-page-header>
  </el-affix>
</template>

<style scoped>
.header {
  padding: 0;
  margin: 0;
  background-color: #ffffff;
}
</style>
