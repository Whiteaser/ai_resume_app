<script setup>
import BackHeader from '@/components/BackHeader.vue'
import { ref } from 'vue'
import ServerSDK from '@/utils/ServerSDK'

// 是否选中缩略图
let selectedImage = ref(null)

//展示缩略图详情,下载
const showDetail = (index) => {
  selectedImage.value = './img-cmp/word-img-' + index + '.jpg'
}

//下载
const Download = () => {
  if (!ServerSDK.IsVip()) {
    ElMessage.error('请先成为高级会员')
    throw new Error('请先成为高级会员')
  }

  if (selectedImage.value) {
    ElMessage.info('正在下载..')
    const filename = 'word-' + selectedImage.value.match(/(\d+)/)[0] + '.docx'
    let a = document.createElement('a')
    a.href = './download/' + filename
    a.download = filename
    a.click()
  } else {
    alert('请先选择要下载的Word文档')
  }
}
</script>

<template>
  <!-- 返回 -->
  <back-header pageTitle="文档模版"></back-header>
  <!-- word模板 -->
  <div class="container">
    <div
      class="word-preview"
      v-for="index in 40"
      :key="index"
      @click="showDetail(index)"
    >
      <img
        :src="'./img-cmp/word-img-' + index + '.jpg'"
        alt="Word preview"
        class="preview-img"
      />
    </div>

    <!-- 缩略图详情,下载 -->
    <el-drawer
      v-model="selectedImage"
      title="Word 详情"
      :with-header="true"
      direction="ttb"
      size="80%"
    >
      <div class="content-wrapper">
        <img
          :src="selectedImage"
          alt="Large preview"
          class="large-preview-img"
        />
        <el-button @click="Download" type="primary">Download</el-button>
      </div>
    </el-drawer>
  </div>
</template>

<style scoped>
.container {
  display: flex;
  flex-wrap: wrap;
}

/* 缩略图 */
.word-preview {
  flex: 0 0 50%;
  box-sizing: border-box;
  padding: 10px;
  text-align: center;
}

.preview-img {
  max-width: 100%;
  height: auto;
  border: 2px solid black;
  cursor: pointer;
}

/* 居中 */
.el-drawer__body {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  height: 100%;
}

.content-wrapper {
  /* position: relative; */
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100%;
}

.large-preview-img {
  max-width: 95%;
  max-height: 95%;
  border: 2px solid black;
  margin-bottom: 20px;
}

.download-btn {
  color: skyblue;
}
</style>
