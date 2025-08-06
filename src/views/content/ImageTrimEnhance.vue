<script setup>
import BackHeader from '@/components/BackHeader.vue'
import { ref } from 'vue'
import { Plus } from '@element-plus/icons-vue'
import { ImageTrimEnhance } from '@/api/hehexinxi.js'

const imgUrl = ref('')
const imgFile = ref('') // 保存上传的文件对象
const previewResult = ref('')
const hasConverted = ref(false)

const onSelectFile = (uploadFile) => {
  const file = uploadFile.raw
  if (!file.type.startsWith('image/')) {
    ElMessage.error('请选择图片文件！')
    throw new Error('请选择图片文件！')
  }
  imgUrl.value = URL.createObjectURL(file) // 用于预览的图片链接
  imgFile.value = file // 保存上传的文件对象
}

async function getFileData(file) {
  return new Promise((resolve, reject) => {
    let reader = new FileReader();

    reader.onload = function(event) {
      resolve(event.target.result); // 这就是file的二进制数据
    };

    reader.onerror = function(error) {
      reject(error);
    };

    reader.readAsArrayBuffer(file);
  });
}
const enhanceImage = async () => {
  let loadingInstance = ElLoading.service({
    fullscreen: true,
    text: '正在上传...'
  })
  try {
    if (!imgFile.value) {
      ElMessage.error('请上传图片！')
      return
    }

    const fileData = await getFileData(imgFile.value) // 读取文件数据
    const result = await ImageTrimEnhance(fileData) // 传递文件对象
    if (result) {
      previewResult.value = result // 更新预览结果为图片的 URL
      hasConverted.value = true // 请求成功后设置为 true
      ElMessage.success('转换成功')
    } else {
      ElMessage.error('转换失败')
    }
  } catch (error) {
    console.error('Error:', error)
    ElMessage.error('图片转换失败')
  } finally {
    loadingInstance.close()
  }
}

const onButtonClickedsave = () => {
  if (!hasConverted.value) {
    ElMessage.error('暂无照片转换')
    return
  }

  // 创建下载链接并保存图片
  const downloadLink = document.createElement('a')
  downloadLink.href = `data:image/jpeg;base64,${previewResult.value}`
  downloadLink.download = 'EnhancedImage.png'
  document.body.appendChild(downloadLink)
  downloadLink.click()
  document.body.removeChild(downloadLink)
}

// 创建一个隐藏的文件输入元素
const createFileInput = () => {
  const input = document.createElement('input')
  input.type = 'file'
  input.accept = 'image/*' // 只接受图片文件
  input.style.display = 'none'
  input.addEventListener('change', enhanceImage)
  document.body.appendChild(input)
  return input
}

// 初始化隐藏的文件输入元素
imgFile.value = createFileInput()
</script>

<template>
  <back-header pageTitle="图片切边增强"></back-header>
  <div class="container">
    <el-card class="box" :body-style="{ padding: 0 }">
      <div class="picture">
        <el-upload
          ref="uploadRef"
          :auto-upload="false"
          class="avatar-uploader"
          :show-file-list="false"
          :on-change="onSelectFile"
        >
          <img v-if="imgUrl" :src="imgUrl" class="avatar" />
          <el-icon v-else class="avatar-uploader-icon">
            <Plus />
          </el-icon>
        </el-upload>
      </div>
    </el-card>
    <div class="button-row">
      <el-button class="button" @click="enhanceImage">开始转换</el-button>
      <el-button class="button" @click="onButtonClickedsave">保存</el-button>
    </div>

    <el-card class="box" :body-style="{ padding: 0 }">
      <div class="picture">
        <img
          v-if="hasConverted"
          :src="'data:image/jpeg;base64,' + previewResult"
          class="avatar"
        />
      </div>
    </el-card>
  </div>
</template>

<style scoped>
.el-card {
  border: 0;
}

.el-card.is-always-shadow {
  box-shadow: 2px 2px 10px 0 rgba(0, 0, 0, 0.258);
}

.container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 90vh;

  .box {
    width: 90%;
    height: 300px;
    margin: 10px 0;
    /* padding: 20px; */
    border-radius: 20px;
    display: flex;
    justify-content: center;
    align-items: center;
    text-align: center;

    .picture {
      margin: 0;
      height: 100%;
      width: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
      position: relative;
    }
  }

  .button-row {
    display: flex;
    width: 80%;
    justify-content: space-between;

    .button {
      background-color: #c2fae9;
      color: #000000;
      /* border: none; */
      padding: 10px 10px;
      border-radius: 10px;
      cursor: pointer;
      width: 100%;
      font-size: 15px;
    }
  }

  .avatar {
    margin: 0;
    padding: 0;
    max-width: 90%;
    max-height: 250px;
  }

  .avatar-uploader-icon {
    font-size: 50px;
    color: #8c939d;
    width: 323px;
    height: 250px;
    text-align: center;
  }
}
</style>
