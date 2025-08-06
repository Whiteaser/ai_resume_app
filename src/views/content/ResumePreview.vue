<script setup>
import BackHeader from '@/components/BackHeader.vue'
import { useRouter } from 'vue-router'
import { useUserResumeInfoStore } from '@/stores'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'
import { ref, onMounted } from 'vue'
import ServerSDK from '@/utils/ServerSDK'

const router = useRouter()
const userStore = useUserResumeInfoStore()

// 获取图片列表
const images = ref([])
const loadImages = async () => {
  let index = 1
  let found = true
  while (found) {
    const imagePath = `./template/temp${index}.jpg`
    try {
      // 尝试加载图片，如果成功则添加到列表中
      await loadImage(imagePath)
      images.value.push(imagePath)
      index++
    } catch (error) {
      // 如果加载失败则跳出循环
      found = false
    }
  }
}
const loadImage = async (src) => {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve()
    img.onerror = (error) => reject(error)
    img.src = src
  })
}

// 点击不同模版展示不同页面
const navigateToTemplate = (templateNumber) => {
  router.push({ path: `/resumePreview/temp${templateNumber + 1}` })
}

// 导出为PDF
const exportToPDF = async () => {
  if (!ServerSDK.IsVip()) {
    ElMessage.error('请先成为高级会员')
    throw new Error('请先成为高级会员')
  }
  try {
    const dom = document.querySelector('.previewContent')
    if (!dom) {
      console.error('找不到要转换的 DOM 节点')
      return
    }

    const contentWidth = dom.offsetWidth // 获取内容宽度
    const contentHeight = dom.offsetHeight // 获取内容高度

    const pdfWidth = contentWidth / 25.4 // 将宽度转换为英寸
    const pdfHeight = contentHeight / 25.4 // 将高度转换为英寸

    // 设置更高的分辨率
    const dpi = 300 // 设置 DPI 为 300，可以根据需要调整
    const scale = dpi / 96 // 计算缩放比例，96 是默认的屏幕 DPI

    const canvas = document.createElement('canvas')
    canvas.width = contentWidth * scale
    canvas.height = contentHeight * scale

    // const context = canvas.getContext('2d')

    html2canvas(dom, { canvas, background: '#ffffff', scale }).then(
      (canvas) => {
        const imgData = canvas.toDataURL('image/jpeg')
        const pdf = new jsPDF('p', 'in', [pdfWidth, pdfHeight]) // 设置页面布局为纵向，单位为英寸

        pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight)
        pdf.save('resume.pdf')
      }
    )
  } catch (error) {
    console.error('导出PDF失败:', error)
  }
}

// 在组件挂载后加载图片
onMounted(loadImages)
</script>

<template>
  <back-header pageTitle="简历预览"></back-header>

  <el-card class="previewResume" :body-style="{ padding: 0 }" shadow="always">
    <router-view
      class="previewContent"
      :resumeInfo="userStore.userResumeInfo"
    ></router-view>
  </el-card>

  <el-card :body-style="{ padding: 0 }" shadow="never" class="templateResumes">
    <el-scrollbar>
      <div class="scrollbar-flex-content">
        <p
          v-for="(item, index) in images"
          :key="index"
          class="scrollbar-demo-item"
          @click="navigateToTemplate(index)"
        >
          <img :src="item" alt="" class="previewImg" />
        </p>
      </div>
    </el-scrollbar>
  </el-card>

  <el-affix position="bottom" :offset="10">
    <el-card :body-style="{ padding: 0 }" shadow="always" class="bottomCard">
      <el-row>
        <el-col :span="24">
          <el-button
            @click="exportToPDF"
            type="primary"
            plain
            class="bottomButton"
          >
            下载简历
          </el-button>
        </el-col>
      </el-row>
    </el-card>
  </el-affix>
</template>

<style scoped>
.el-card.is-always-shadow {
  box-shadow: 0 5px 5px 0 rgba(0, 0, 0, 0.258);
}

.el-card {
  border: 0;
  background: transparent;
}

.previewResume {
  margin: 10px auto;
  width: 320px;
  /* 设置预览框宽度为页面最宽360px的80% */
  height: calc(320px * 1.414);
  /* 根据 A4 页面的宽高比计算预览框的高度 */
  border: 2px dashed rgba(0, 0, 0, 0.33);
}

.templateResumes {
  padding: 0;
  height: 90px;
  line-height: 90px;

  .previewImg {
    width: 100%;
    height: auto;
  }

  .scrollbar-flex-content {
    display: flex;
  }

  .scrollbar-demo-item {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 64px;
    height: 90px;
    margin: 0px 5px 0 0;
    text-align: center;
    border-radius: 4px;
    background: rgba(0, 0, 0, 0.258);
    color: #fff;
  }
}

.bottomCard {
  margin: 10px 0 0 0;
  padding: 8px 10px;
  background-color: #c2fae9;

  .bottomButton {
    width: 100%;
  }
}
</style>
