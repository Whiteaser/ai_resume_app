<script setup>
import {
  Briefcase,
  Document,
  DocumentCopy,
  Promotion,
  UploadFilled
} from '@element-plus/icons-vue'

import { useRouter } from 'vue-router'
import ServerAPI from '@/utils/ServerAPI'
import { onMounted, ref } from 'vue'
import { PdfToWord } from '@/api/hehexinxi.js'

import noticeImage from '@/assets/notice.png'
import ad1 from '@/assets/ad1.jpg'
import ad2 from '@/assets/ad2.jpg'
import ad3 from '@/assets/ad3.jpg'
import toResumeImg from '@/assets/toResumeImg.png'
import { ElMessage } from 'element-plus'

const notice_empty_src = ref(noticeImage)
const ad_empty_src = ref([ad1, ad2, ad3])
const notice_src = ref('') // 公告图片链接
const ad_src = ref([]) // 广告图片链接
const loading = ref(true)
const drawer_pTOw = ref(false)

onMounted(async () => {
  const bannerRes = await ServerAPI.async_getRequest('GetBanner')
  loading.value = false
  if (bannerRes && bannerRes.code === 200) {
    // 请求成功
    for (const i of bannerRes.data) {
      if (i.type == 'notice') notice_src.value = i.src
      else if (i.type == 'ad') ad_src.value.push(i)
    }
  } else {
    ElMessage.error('获取Banner失败')
  }
})

const router = useRouter()
const toResumePage = () => {
  router.push('/resume')
}
const toResumenTemp = () => {
  router.push('/resumeTemplate')
}
const toWorldTemp = () => {
  router.push('/worldTemplate')
}

const drawer = ref(false)

const onButtonClicked = (buttonName) => {
  // console.log(`${buttonName} clicked`)
  switch (buttonName) {
    case 'ImageTrimEnhance':
      router.push('/ImageTrimEnhance')
      break
    case 'OCR':
      router.push('/OCR')
      break
    case 'PDFtoWord':
      drawer_pTOw.value = true
      break
    case 'identifyIDCard':
      router.push('/identifyIDCard')
      break
    default:
      ElMessage.info('功能即将上线')
  }
}

//Pdf转Word
const uploadRef = ref(null)
const fileList = ref([])
const downloadUrl = ref('')

const beforeUpload = (file) => {
  // 文件大小检查，20MB
  const isLt20M = file.size / 1024 / 1024 < 20
  if (!isLt20M) {
    alert('文件大小不能超过 20MB!')
  }
  return false // 阻止自动上传
}

async function getFileData(file) {
  return new Promise((resolve, reject) => {
    let reader = new FileReader()

    reader.onload = function (event) {
      resolve(event.target.result) // 这就是file的二进制数据
    }

    reader.onerror = function (error) {
      reject(error)
    }

    reader.readAsArrayBuffer(file)
  })
}
const submitUpload = async () => {
  if (fileList.value.length === 0) {
    ElMessage.error('请先选择一个PDF文件')
    return
  }

  let loadingInstance = ElLoading.service({
    fullscreen: true,
    text: '正在转换...'
  })

  try {
    const file = fileList.value[0].raw // 获取原始文件

    // 获取文件数据
    const fileData = await getFileData(file)
    const response = await PdfToWord(fileData, file.name)
    if (response) {
      // 生成下载链接
      downloadUrl.value = `data:application/octet-stream;base64,${response}`
      ElMessage.success('转换完成')
    } else {
      ElMessage.error('转换失败')
      console.log(`转换失败: ${response.data.message}`)
    }
  } catch (error) {
    console.error('上传失败:', error)
    ElMessage.error('上传失败')
  } finally {
    loadingInstance.close()
  }
}

const downloadFile = () => {
  const link = document.createElement('a')
  link.href = downloadUrl.value
  link.download = 'converted.docx' // 指定下载文件名
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

const handleChange = (file, fileList) => {
  // 清空当前文件列表并只添加最新的文件
  fileList.splice(0, fileList.length - 1)
}
</script>

<template>
  <div>
    <el-card class="homepage">
      <!-- logo -->
      <div class="logo">
        <div>AiResume</div>
        <div>
          <img src="@/assets/small.png" alt="Your Image" class="logo-img" />
        </div>
      </div>

      <!-- 公告 -->
      <div class="notice">
        <img
          v-if="notice_src"
          :src="notice_src"
          style="width: 100%; height: 100%"
          alt=""
        />
        <img
          v-else
          class="emptyNotice"
          :src="notice_empty_src"
          style="width: 100%; height: 100%"
          alt="默认公告图"
        />
      </div>

      <!-- 广告位 -->
      <div class="ad">
        <el-carousel
          v-if="ad_src.length > 0"
          indicator-position="none"
          arrow="never"
          trigger="click"
          height="50px"
          class="hasAd"
        >
          <el-carousel-item v-for="i of ad_src" :key="i">
            <a :href="i.link" target="_blank">
              <img :src="i.src" alt="" />
              <!-- 将宽度设置为100% -->
            </a>
          </el-carousel-item>
        </el-carousel>
        <el-carousel
          v-else
          indicator-position="none"
          arrow="never"
          trigger="click"
          height="50px"
          class="emptyAd"
        >
          <el-carousel-item v-for="item of ad_empty_src" :key="item">
            <img :src="item" alt="默认广告图" />
          </el-carousel-item>
        </el-carousel>
      </div>

      <!-- 简历信息录入 -->
      <el-card class="info-entry" :body-style="{ padding: 0 }" shadow="never">
        <el-row class="info-entry-content">
          <el-col :span="12" class="info-entry-left">
            <img :src="toResumeImg" alt="" />
          </el-col>
          <el-col :span="12" class="info-entry-right">
            <el-button type="primary" plain @click="toResumePage">
              <el-icon> <Promotion /> </el-icon>前往制作简历
            </el-button>
          </el-col>
        </el-row>
      </el-card>

      <!-- 样式、模板、工具包 -->
      <el-row class="tools">
        <!-- Resume Styles -->
        <el-col :span="8">
          <el-card shadow="never" class="custom-card" @click="toResumenTemp">
            <div class="tools-item">
              <el-icon class="tools-icon">
                <DocumentCopy />
              </el-icon>
              <div class="tools-span">
                <span>简历样式</span>
              </div>
            </div>
          </el-card>
        </el-col>

        <!-- Word Templates -->
        <el-col :span="8">
          <el-card class="custom-card" shadow="never" @click="toWorldTemp">
            <div class="tools-item">
              <el-icon class="tools-icon">
                <Document />
              </el-icon>
              <div class="tools-span-long">
                <span>Word模板</span>
              </div>
            </div>
          </el-card>
        </el-col>

        <!-- Toolbox -->
        <el-col :span="8">
          <el-card class="custom-card" shadow="never" @click="drawer = true">
            <div class="tools-item">
              <el-icon class="tools-icon">
                <Briefcase />
              </el-icon>
              <div class="tools-span">
                <span>工具包</span>
              </div>
            </div>
          </el-card>
        </el-col>
      </el-row>

      <el-drawer
        direction="btt"
        v-model="drawer"
        title="工具包"
        :with-header="true"
        size="40%"
        class="toolDrawer"
      >
        <el-row class="toolDrawer">
          <el-col :span="12">
            <el-button
              class="drawerButton"
              plain
              type="info"
              @click="onButtonClicked('ImageTrimEnhance')"
            >
              图片切边增强
            </el-button>
          </el-col>
          <el-col :span="12">
            <el-button
              class="drawerButton"
              plain
              type="success"
              @click="onButtonClicked('OCR')"
            >
              文字识别
            </el-button>
          </el-col>
          <el-col :span="12">
            <el-button
              class="drawerButton"
              plain
              type="warning"
              @click="onButtonClicked('PDFtoWord')"
            >
              PDF转Word
            </el-button>
          </el-col>
          <el-col :span="12">
            <el-button
              class="drawerButton"
              plain
              type="primary"
              @click="onButtonClicked('identifyIDCard')"
            >
              身份证识别
            </el-button>
          </el-col>
        </el-row>
      </el-drawer>
    </el-card>

    <!-- Pdf转Word -->
    <el-drawer
      v-model="drawer_pTOw"
      title="Pdf转Word"
      :with-header="true"
      :append-to-body="true"
      direction="ttb"
      size="70%"
    >
      <el-upload
        ref="uploadRef"
        class="upload-demo"
        drag
        :on-change="handleChange"
        :file-list="fileList"
        :before-upload="beforeUpload"
        :auto-upload="false"
        multiple
        v-model:file-list="fileList"
      >
        <el-icon class="el-icon--upload"><upload-filled /></el-icon>
        <i class="el-icon-upload"></i>
        <div class="el-upload__text">拖拽 文件 或 <em>点击 上传</em></div>
        <template v-slot:tip>
          <div class="el-upload__tip">
            仅能上传 Pdf 文件，大小不能超过 20 MB
          </div>
        </template>
      </el-upload>
      <div class="pdf-transform-container">
        <el-space>
          <el-button type="primary" @click="submitUpload" size="large" round
            >上传 转换</el-button
          >
          <el-button
            type="success"
            @click="downloadFile"
            size="large"
            round
            :disabled="!downloadUrl"
            >下载 文件</el-button
          >
        </el-space>
      </div>
    </el-drawer>
  </div>
</template>

<style scoped>
.el-card {
  border: 0;
}

.el-card.is-always-shadow {
  box-shadow: 2px 2px 10px 0 rgba(0, 0, 0, 0.258);
}

.homepage {
  justify-content: center;
  background-color: #c2fae9;
}

.logo {
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 21px;
  font-weight: 700;
  color: #000000a1;
  margin: 10px 0 20px 0;
}

.logo-img {
  height: 20px;
  margin: 0 0 12px 0px;
  /* border: 1px solid #000000a1; */
  border-radius: 50%;
}

.notice {
  height: 150px;
  text-align: center;
  margin: 0 20px 10px 20px;
  padding: 0;
  background: #ffffffa6;
}

.emptyNotice {
  width: 100%;
}

.ad {
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 0 20px 20px 20px;
  /* padding: 5px; */
  /* background: #ffffffa6; */
  height: 30px;
  line-height: 30px;
}

.hasAd,
.emptyAd {
  margin: 0;
  width: 100%;
  height: 40px;
  line-height: 40px;

  img {
    height: 40px;
    width: 100%;
  }
}

.info-entry {
  height: 150px;
  background-color: rgba(255, 255, 255, 0);
  margin: 10px 20px;
  border-radius: 20px;
  display: flex;
  align-items: center;
  text-align: center;

  .info-entry-content {
    display: flex;
    align-items: center;
    text-align: center;
  }

  .info-entry-left {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    text-align: center;

    img {
      max-width: 100%;
      max-height: 100%;
      border-radius: 20px;
    }
  }

  .info-entry-right {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    text-align: center;
  }
}

.tools {
  margin: 10px 10px 10px 10px;
}

.tools-item {
  display: flex;
  font-size: 40px;
  flex-direction: column;
  align-items: center;
  /* color: rgb(119, 119, 119); */
}

.tools-icon {
  font-size: 30px;
}

.tools-span {
  margin-top: 8px;
  font-size: 13px;
  font-weight: bold;
}

.tools-span-long {
  margin-top: 8px;
  font-size: 13px;
  font-weight: bold;
  display: inline-block;
  white-space: nowrap;
}

.custom-card {
  border-radius: 20px;
  margin: 0 3px;
  height: 80px;
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
  background-color: rgba(255, 255, 255, 0.728);
}

.toolDrawer {
  width: 100%;
  padding: 0px 0px;
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;

  .drawerButton {
    font-size: 12px;
    width: 90%;
    margin: 5px 0px 5px 0px;
    font-size: 12px;
  }
}

.pdf-transform-container {
  margin-top: 10vw;
  display: flex;
  justify-content: center;
}

.el-upload__tip {
  color: gray;
}
</style>
