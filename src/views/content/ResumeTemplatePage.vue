<script setup>
import BackHeader from '@/components/BackHeader.vue'
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const selectedImage = ref(null)
const router = useRouter()
const images = ref([])
const isLoading = ref(true)

const loadImages = async () => {
  let index = 1
  let found = true
  while (found) {
    const imagePath = `./template/temp${index}.jpg`
    try {
      await loadImage(imagePath)
      images.value.push(imagePath)
      index++
      // 添加延迟关闭 loading 状态的逻辑
      setTimeout(() => {
        isLoading.value = false
      }, 1000)
    } catch (error) {
      found = false
    }
  }
  isLoading.value = false // 所有图片加载完毕后，将isLoading标志位设为false
}

const loadImage = async (src) => {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve()
    img.onerror = (error) => reject(error)
    img.src = src
  })
}

const showDetail = (image) => {
  selectedImage.value = image
}

const goToResumePage = () => {
  router.push('/resume')
}

onMounted(loadImages)
</script>

<template>
  <back-header pageTitle="简历样式"></back-header>

  <div class="container">
    <div
      v-loading="isLoading"
      class="resume-preview"
      v-for="(image, index) in images"
      :key="index"
      @click="showDetail(image)"
    >
      <img :src="image" alt="Resume preview" class="preview-img" />
      <span v-if="selectedImage === image" class="fuzzyBox">
        <el-button
          @click="goToResumePage"
          class="resume-button"
          type="primary"
          plain
        >
          先填信息再选样式
        </el-button>
      </span>
    </div>
  </div>
</template>

<style scoped>
.container {
  display: flex;
  flex-wrap: wrap;
}

.loading {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.resume-preview {
  position: relative;
  flex: 0 0 50%;
  box-sizing: border-box;
  padding: 5px;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
}

.preview-img {
  width: 100%;
  height: auto;
  border: 2px solid black;
}

.fuzzyBox {
  background-color: #b4b4b482;
  display: flex;
  text-align: center;
  align-items: center;
  justify-content: center;
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.resume-button {
  position: relative;
  z-index: 1;
}
</style>
