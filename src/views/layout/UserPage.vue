<script setup>
import { useRouter } from 'vue-router'
import {
  Service,
  CircleClose,
  Setting,
  ArrowRight,
  Document,
  User
} from '@element-plus/icons-vue'
import ServerSDK from '@/utils/ServerSDK'
import { ref, reactive } from 'vue'
import { useUserLoginInfoStore } from '@/stores'

// 由于是在 setup 中，直接使用 useRouter 获取 router 实例
const router = useRouter()
const useStore = useUserLoginInfoStore()

// 成为会员
const showDialog = ref(false)
const toVip = () => {
  showDialog.value = true
}
// const purchaseVip = () => {
//   localStorage.setItem('vipUser', 'true')
//   showDialog.value = false
//   // Optionally add a success message
//   ElMessage.success('购买成功，您已成为高级会员！')
// }
const purchaseVip = async () => {
  try {
    const response = await ServerSDK.SubscribeVIP()
    if (response === 1) {
      ElMessage.success('购买成功，您已成为会员')
      showDialog.value = false
    } else {
      ElMessage.error('购买失败，请重试')
    }
  } catch (error) {
    ElMessage.error('购买失败，请重试')
  }
}

// 我的简历
const onMyResume = () => {
  ElMessage.info('功能正在开发中...')
}
// 常见问题
const onCommonQuestions = () => {
  router.push('/uesr-commonquestions')
}
// 设置
const onSetting = () => {
  router.push('/user-setting')
}
//招聘直通车
const onRecruit = () => {
  router.push('user-recruit')
}

let userInfo = reactive({
  phone: '未登录用户'
})
try {
  let SDK_userInfo = ServerSDK.getUserInfo()
  if (JSON.stringify(SDK_userInfo) === '{}') {
    throw new Error('获取用户信息失败')
  } else {
    for (let key in SDK_userInfo) {
      userInfo[key] = SDK_userInfo[key]
    }
  }
} catch (error) {
  ElMessage.error('获取用户信息失败')
}

const logOut = () => {
  setTimeout(() => {
    ServerSDK.logout()
    useStore.removeToken()
    router.push('/')
  }, 2000)
  ElMessage.success('退出登录成功')
}
</script>

<template>
  <div class="me">
    <div class="content">
      <div class="user-info">
        <div class="info">
          <div class="demo-type">
            <img
              src="@/assets/avatar.jpg"
              style="width: 50px; border-radius: 50%"
            />
          </div>
          <div v-if="ServerSDK.IsLogin()" class="user-desc">
            <span>手机用户：{{ userInfo.phone }}</span>
            <span>
              <el-button
                v-if="ServerSDK.IsVip()"
                type="primary"
                style="width: 50px; height: 25px; font-size: 10px"
              >
                高级会员
              </el-button>
              <el-button
                v-else
                @click="toVip"
                type="primary"
                style="width: 50px; height: 25px; font-size: 10px"
              >
                成为会员
              </el-button>
              <el-button
                @click="logOut"
                type="info"
                plain
                style="width: 50px; height: 25px; font-size: 10px"
              >
                退出登录
              </el-button>
            </span>
          </div>
          <div v-else class="user-desc">
            <span>欢迎您的使用</span>
            <RouterLink to="/login">
              <el-button
                type="primary"
                style="width: 100x; height: 25px; font-size: 15px"
                >登录/注册</el-button
              >
            </RouterLink>
          </div>
        </div>
      </div>

      <ul class="user-list">
        <li v-if="ServerSDK.IsLogin()" class="clickable-item">
          <button class="list-item-button" @click="onMyResume">
            <div class="left-content">
              <el-icon>
                <Document />
              </el-icon>
              <span>我的简历</span>
            </div>
            <el-icon>
              <ArrowRight />
            </el-icon>
          </button>
        </li>
        <li class="clickable-item">
          <button class="list-item-button" @click="onCustomerService">
            <div class="left-content">
              <el-icon>
                <Service />
              </el-icon>
              <span>客服</span>
            </div>
            <div class="right-content">
              <i style="font-size: 12px; color: #000000a1">15828423269</i>
              <!-- <el-icon>
                <ArrowRight />
              </el-icon> -->
            </div>
          </button>
        </li>
        <li class="clickable-item">
          <button class="list-item-button" @click="onCommonQuestions">
            <div class="left-content">
              <el-icon>
                <CircleClose />
              </el-icon>
              <span>常见问题</span>
            </div>
            <el-icon>
              <ArrowRight />
            </el-icon>
          </button>
        </li>
        <li class="clickable-item">
          <button class="list-item-button" @click="onRecruit">
            <div class="left-content">
              <el-icon>
                <user />
              </el-icon>
              <span>招聘直通车</span>
            </div>
            <el-icon>
              <ArrowRight />
            </el-icon>
          </button>
        </li>
        <li class="clickable-item">
          <button class="list-item-button" @click="onSetting">
            <div class="left-content">
              <el-icon>
                <Setting />
              </el-icon>
              <span>设置</span>
            </div>
            <el-icon>
              <ArrowRight />
            </el-icon>
          </button>
        </li>
      </ul>
    </div>
  </div>

  <el-dialog v-model="showDialog" title="购买会员" :width="350">
    <el-form class="purchaseVipForm">
      <el-form-item label="高级会员" class="purchaseVipText">
        成为高级会员将直接享受本产品中的所有功能，包括但不限于下载PDF版本简历、身份证识别、PDF转Word等高级工具。
      </el-form-item>
      <el-form-item class="button-group">
        <el-button type="primary" @click="purchaseVip">确认购买</el-button>
        <el-button @click="showDialog = false">取消</el-button>
      </el-form-item>
    </el-form>
  </el-dialog>
</template>

<style scoped>
.purchaseVipForm {
  text-align: right;
}

.purchaseVipText {
  text-align: justify;
  display: block;
}

.button-group {
  display: inline-flex;
}

.me {
  display: flex;
  justify-content: center;
  width: 100%;
}

.content {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 90%; /* 根据需要调整宽度 */
  margin: 30px 10px 0px 10px;
}

.user-info {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  background-color: #c2fae9;
  height: 150px;
  border-radius: 20px;
  margin-bottom: 20px;
}

.info,
.user-desc {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
}

.user-desc span,
.user-desc el-button,
.RouterLink {
  text-align: center;
  width: 100%; /* 使按钮和文字占满其父元素宽度 */
  margin: 5px 0; /* 添加一些垂直间距 */
}

.user-list {
  list-style-type: none;
  padding: 0;
  width: 100%;
}

.clickable-item {
  display: flex;
  width: 100%;
  border-bottom: 1px solid #eaeaea;
}

.list-item-button {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  padding: 10px;
  background: none;
  border: none;
  font-size: 15px;
}

.left-content {
  display: flex;
  align-items: center;
}

.left-content span {
  margin-left: 10px; /* 图标和文本之间的间距 */
}
</style>
