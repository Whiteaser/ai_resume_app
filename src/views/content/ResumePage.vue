<script setup>
import { ref, onMounted, onUnmounted, nextTick, onBeforeMount } from 'vue'
import { Plus } from '@element-plus/icons-vue'
import { useUserResumeInfoStore } from '@/stores'
import { useRouter } from 'vue-router'

import EditBasicInfo from './components/EditBasicInfo.vue'
import EditHuntWill from './components/EditHuntWill.vue'
import EditSelfAssessment from './components/EditSelfAssessment.vue'
import ModuleComponents from './components/ModuleComponents.vue'
import BackHeader from '@/components/BackHeader.vue'

import ServerSDK from '@/utils/ServerSDK'

const router = useRouter()
const userStore = useUserResumeInfoStore()

const formModel = ref()
// 模块列表
const moduleList = ref([
  {
    title: 'educationExperience',
    name: '教育经历',
    experience: '经历时间',
    chooseSelect: '学历',
    chooseSelectList: [
      '小学',
      '初中',
      '高中',
      '专科',
      '本科',
      '研究生',
      '硕士',
      '博士'
    ],
    labelFirst: '学校名称',
    labelSecond: '专业名称',
    description: '经历描述'
  },
  {
    title: 'schoolExperience',
    name: '在校经历',
    experience: '经历时间',
    chooseSelect: '',
    labelFirst: '经历名称',
    labelSecond: '',
    description: '经历描述'
  },
  {
    title: 'internshipExperience',
    name: '实习经历',
    experience: '经历时间',
    chooseSelect: '',
    labelFirst: '公司名称',
    labelSecond: '工作职位',
    description: '经历描述'
  },
  {
    title: 'projectExperience',
    name: '项目经历',
    experience: '项目时间',
    chooseSelect: '',
    labelFirst: '项目名称',
    labelSecond: '',
    description: '经历描述'
  },
  {
    title: 'vocationalSkills',
    name: '职业技能'
  },
  {
    title: 'certificates',
    name: '获奖证书'
  },
  {
    title: 'hobbies',
    name: '兴趣爱好'
  },
  {
    title: 'customize',
    name: '自定义'
  }
])

// 顶部轮播通知
const message = ref(
  // 示例公告，可以动态更新
  '各位亲爱的用户请注意：点击每一个板块便可以进行编辑操作哦~在全部信息填写完全之后记得点击【保存信息】方便下次快速编辑哦~感谢亲亲选择我们的产品，希望亲亲能使用愉快！'
)
const marqueeContainer = ref(null)
const marqueeContent = ref(null)
const speed = ref(0.8) // 滚动速度，单位是像素
let animationFrameId
const startMarquee = async () => {
  await nextTick() // 确保DOM已经更新
  let currentPosition = marqueeContainer.value.offsetWidth // 从容器右侧开始滚动

  const step = () => {
    // 如果内容完全滚出视图，重置位置为容器宽度，实现无缝滚动
    if (currentPosition <= -marqueeContent.value.offsetWidth - 1000) {
      currentPosition = marqueeContainer.value.offsetWidth
    } else {
      currentPosition -= speed.value
    }
    marqueeContent.value.style.transform = `translateX(${currentPosition}px)`
    animationFrameId = requestAnimationFrame(step)
  }
  animationFrameId = requestAnimationFrame(step)
}

onBeforeMount(async () => {
  userStore.getUserResumeInfo()
  formModel.value = { ...userStore.userResumeInfo }
  imgUrl.value = formModel.value.identification
})

onMounted(() => {
  startMarquee()
  ElMessage.success('信息已加载！')
})

onUnmounted(() => {
  if (animationFrameId) {
    cancelAnimationFrame(animationFrameId)
  }
})

// 公告
const onMarquee = () => {}
// 证件照
const imgUrl = ref()
const uploadRef = ref()
const onSelectFile = (uploadFile) => {
  // 基于 FileReader 读取图片做预览
  const reader = new FileReader()
  reader.readAsDataURL(uploadFile.raw)
  reader.onload = () => {
    imgUrl.value = reader.result
    // console.log(imgUrl.value)
  }
}
// 个人基本信息
const dialogBasic = ref(false)
const onBasicInfo = () => {
  dialogBasic.value.open()
}
// 求职意愿
const dialogHunt = ref(false)
const onHuntWill = () => {
  dialogHunt.value.open()
}
// 自我评价
const dialogAssessment = ref(false)
const onSelfAssessment = () => {
  dialogAssessment.value.open()
}
// 保存
const onSave = async () => {
  userStore.updateUserResumeInfo(formModel.value)
  userStore.userResumeInfo.identification = imgUrl.value

  // console.log(userStore.userResumeInfo)

  let loadingInstance = ElLoading.service({
    fullscreen: true,
    text: '正在上传...'
  })

  // 发送请求到后端把仓库对象给数据库
  try {
    await ServerSDK.SetUserResume(userStore.userResumeInfo)
    userStore.getUserResumeInfo()
    ElMessage.success('信息已保存！')
    // console.log(res)
    // console.log(ServerSDK.GetUserResume())
  } catch (error) {
    ElMessage.error('信息保存失败！')
    console.error('Error uploading file:', error)
  } finally {
    if (loadingInstance) loadingInstance.close()
  }
}
// 删除
const onDelete = () => {
  formModel.value = {}
  imgUrl.value = ''
  userStore.clearUserResumeInfo()
  ElMessage.success('信息已删除！')
}
// 生成
const onSubmit = () => {
  // 跳转到模版界面
  router.push('/resumePreview')
}
</script>

<template>
  <!-- 页头 -->
  <back-header pageTitle="简历制作"></back-header>

  <!-- 顶部公告 -->
  <el-card
    @click="onMarquee"
    :body-style="{ padding: 0 }"
    shadow="always"
    class="marqueeCard"
  >
    <div class="marquee" ref="marqueeContainer">
      <div class="marquee-content" ref="marqueeContent">
        {{ message }}
      </div>
    </div>
  </el-card>

  <!-- 中间信息 -->
  <el-card :body-style="{ padding: 0 }" shadow="always" class="midCard">
    <!-- 基础信息 -->
    <el-row>
      <!-- 个人基本信息和求职意愿 -->
      <el-col :span="15">
        <el-row>
          <el-card
            @click="onBasicInfo"
            class="basicInfo"
            :body-style="{ padding: 0 }"
            shadow="never"
          >
            <h3>个人基本信息</h3>
            <hr />
            <el-row>
              <el-col :span="12">
                <p>姓名：{{ userStore.userResumeInfo.name }}</p>
              </el-col>
              <el-col :span="12">
                <p>性别：{{ userStore.userResumeInfo.gender }}</p>
              </el-col>
              <el-col :span="12">
                <p>年龄：{{ userStore.userResumeInfo.age }}</p>
              </el-col>
              <el-col :span="24">
                <p>电话：{{ userStore.userResumeInfo.phone }}</p>
              </el-col>
            </el-row>
          </el-card>
        </el-row>
        <el-row>
          <el-card
            @click="onHuntWill"
            class="huntWill"
            :body-style="{ padding: 0 }"
            shadow="never"
          >
            <h3>求职意愿</h3>
            <hr />
            <el-row>
              <el-col :span="12">
                <p>城市：{{ userStore.userResumeInfo.willingCity }}</p>
              </el-col>
              <el-col :span="12">
                <p>薪资：{{ userStore.userResumeInfo.willingSalary }}</p>
              </el-col>
              <el-col :span="24">
                <p>职位：{{ userStore.userResumeInfo.willingJob }}</p>
              </el-col>
            </el-row>
          </el-card>
        </el-row>
      </el-col>

      <!-- 证件照 -->
      <el-col :span="9">
        <el-row>
          <el-card
            class="identification"
            :body-style="{ padding: 0 }"
            shadow="never"
          >
            <h3>证件照</h3>
            <hr />
            <el-upload
              ref="uploadRef"
              :auto-upload="false"
              class="avatar-uploader upload-container"
              :show-file-list="false"
              :on-change="onSelectFile"
            >
              <img v-if="imgUrl" :src="imgUrl" class="avatar" />
              <el-icon v-else class="avatar-uploader-icon">
                <Plus />
              </el-icon>
            </el-upload>
          </el-card>
        </el-row>
      </el-col>
    </el-row>

    <!-- 自我评价 -->
    <el-row>
      <el-col :span="24">
        <el-row>
          <el-card
            @click="onSelfAssessment"
            class="self-assessment"
            :body-style="{ padding: 0 }"
            shadow="never"
          >
            <h3>自我评价</h3>
            <hr />
            <p>{{ userStore.userResumeInfo.selfAssessment }}</p>
          </el-card>
        </el-row>
      </el-col>
    </el-row>

    <!-- 其他模块 -->
    <el-row>
      <el-col :span="24">
        <el-row>
          <el-card
            class="moduleCard"
            :body-style="{ padding: 0 }"
            shadow="never"
          >
            <h3>其他模块</h3>
            <hr />
            <el-scrollbar height="130px">
              <el-row>
                <module-components
                  v-for="item in moduleList"
                  :key="item.name"
                  :item="item"
                >
                </module-components>
              </el-row>
            </el-scrollbar>
          </el-card>
        </el-row>
      </el-col>
    </el-row>
  </el-card>

  <!-- 底部按钮 -->
  <el-affix position="bottom" :offset="10">
    <el-card :body-style="{ padding: 0 }" shadow="always" class="bottomCard">
      <el-row>
        <el-col :span="8">
          <el-button @click="onSave" type="primary" plain class="bottomButton">
            保存信息
          </el-button>
        </el-col>
        <el-col :span="8">
          <el-button @click="onDelete" type="danger" plain class="bottomButton">
            删除信息
          </el-button>
        </el-col>
        <el-col :span="8">
          <el-button
            @click="onSubmit"
            type="success"
            plain
            class="bottomButton"
          >
            生成简历
          </el-button>
        </el-col>
      </el-row>
    </el-card>
  </el-affix>

  <edit-basic-info ref="dialogBasic"></edit-basic-info>
  <edit-hunt-will ref="dialogHunt"></edit-hunt-will>
  <edit-self-assessment ref="dialogAssessment"></edit-self-assessment>
</template>

<style scoped>
.el-card {
  border: 0;
}

.el-card.is-always-shadow {
  box-shadow: 2px 2px 10px 0 rgba(0, 0, 0, 0.258);
}

.marqueeCard {
  margin-top: 5px;
  height: 30px;
  line-height: 30px;
  background-color: #ffee003a;

  .marquee {
    width: 100%;
    overflow: hidden;
    color: #333;
    font-size: 18px;
  }

  .marquee-content {
    white-space: nowrap;
    font-size: 15px;
  }
}

.midCard {
  margin: 10px 0;
  padding: 15px 10px;
  background-color: #c2fae9;

  /* 基本信息 */
  .basicInfo {
    margin: 5px 5px 5px 0;
    height: 90px;
    width: 100%;
    padding: 5px;
  }

  /* 求职意愿 */
  .huntWill {
    margin: 5px 5px 5px 0;
    height: 70px;
    width: 100%;
    padding: 5px;
  }

  /* 证件照 */
  .identification {
    margin: 5px 0 0 0;
    height: 180px;
    width: 100%;
    padding: 5px;

    .avatar-uploader {
      /* background-color: #33333365; */
      text-align: center;
      padding: 10px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      .avatar {
        width: 100px;
        height: 140px;
        display: block;
      }

      .el-upload {
        border: 1px dashed var(--el-border-color);
        border-radius: 6px;
        cursor: pointer;
        position: relative;
        overflow: hidden;
        transition: var(--el-transition-duration-fast);
      }

      .el-upload:hover {
        border-color: var(--el-color-primary);
      }

      .el-icon.avatar-uploader-icon {
        font-size: 50px;
        color: #8c939d;
        width: 100px;
        height: 140px;
        text-align: center;
      }
    }
  }

  /* 自我评价 */
  .self-assessment {
    margin: 5px 0 0 0;
    height: 100px;
    width: 100%;
    padding: 5px;
  }

  /* 其他模块 */
  .moduleCard {
    margin: 5px 0 0 0;
    height: 150px;
    width: 100%;
    padding: 5px;
  }
}

.bottomCard {
  margin: 0 0 0 0;
  padding: 10px 10px;
  background-color: #c2fae9;

  .bottomButton {
    /* font-size: 15px; */
    width: 100%;
  }
}

h3 {
  font-size: 18px;
  margin: 0;
  padding: 0;
}

hr {
  margin: 0;
}

p {
  margin: 0;
  font-size: 13px;
  margin: 5px 0 0 0;
}
</style>
