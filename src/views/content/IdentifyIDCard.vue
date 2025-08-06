<script setup>
import { ref } from 'vue'
import { Plus } from '@element-plus/icons-vue'
import { ElMessage, ElLoading } from 'element-plus'
import { identifyIDCardService } from '@/api/hehexinxi.js'

const imgUrl = ref('')
const imgFile = ref(null)
const hasResult = ref(false)
const result = ref(null)

const onSelectFile = (uploadFile) => {
  const file = uploadFile.raw
  if (!file.type.startsWith('image/')) {
    ElMessage.error('请选择图片文件！')
    throw new Error('请选择图片文件！')
  }
  imgUrl.value = URL.createObjectURL(file)
  imgFile.value = file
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
const identifyIDCard = async () => {
  let loadingInstance = ElLoading.service({
    fullscreen: true,
    text: '正在识别...'
  })
  try {
    if (!imgFile.value) {
      ElMessage.error('请上传图片！')
      return
    }

    const fileData = await getFileData(imgFile.value)
    console.log(fileData)
    const resultData = await identifyIDCardService(fileData)
    if (resultData) {
      // 处理数据，替换键名并过滤掉没有值的键
      result.value = resultData
        .map((item) => {
          const keyMapping = {
            name: '姓名',
            sex: '性别',
            nationality: '民族',
            birth: '出生日期',
            address: '住址',
            id_number: '身份证号'
            // 添加更多键名的映射...
          }
          const mappedKey = keyMapping[item.key]
          if (mappedKey && item.value) {
            return {
              key: mappedKey,
              value: item.value
            }
          }
        })
        .filter((item) => item) // 过滤掉值为 undefined 的项

      hasResult.value = true
      ElMessage.success('识别成功')
    } else {
      ElMessage.error('识别失败')
    }
  } catch (error) {
    console.error('Error:', error)
    ElMessage.error('识别失败')
  } finally {
    loadingInstance.close()
  }
}

const onSaveClicked = () => {
  if (!hasResult.value) {
    ElMessage.error('暂无识别结果')
    return
  }

  // 格式化数据
  const formattedResult = result.value
    .map((item) => `${item.key}: ${item.value}`)
    .join('\n')

  // 创建文本域并设置内容
  const textField = document.createElement('textarea')
  textField.innerText = formattedResult
  document.body.appendChild(textField)

  // 选择文本并复制到剪贴板
  textField.select()
  document.execCommand('copy')

  // 移除文本域
  textField.remove()

  ElMessage.success('已复制到剪贴板')
}
</script>

<template>
  <div>
    <back-header pageTitle="身份证识别"></back-header>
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
        <el-button class="button" @click="identifyIDCard">开始识别</el-button>
        <el-button class="button" @click="onSaveClicked" v-if="hasResult"
          >保存结果</el-button
        >
      </div>

      <el-card class="box" :body-style="{ padding: 0 }" v-if="hasResult">
        <div class="result">
          <p v-for="(item, index) in result" :key="index">
            <span v-if="item.value">{{ item.key }}: {{ item.value }}</span>
          </p>
        </div>
      </el-card>
    </div>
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
      padding: 10px 10px;
      border-radius: 10px;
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

  .result {
    overflow: scroll;
    max-height: 200px;
    padding: 10px;
    font-size: 12px;

    p {
      height: 15px;
    }
  }
}
</style>
