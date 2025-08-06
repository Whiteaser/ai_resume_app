<script setup>
import { User, Lock, Iphone } from '@element-plus/icons-vue'
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserLoginInfoStore } from '@/stores'
import BackHeader from '@/components/BackHeader.vue'
import ServerSDK from '@/utils/ServerSDK'
import ServerAPI from '@/utils/ServerAPI'
import RotationVerification from '@/components/RotationVerification.vue'
import { ElMessage } from 'element-plus'

const useStore = useUserLoginInfoStore()
const form = ref(null)
// 记住我
const rememberMe = ref(false)
const rotationVerificationView = ref(false)

// 表单
const usernameFormModel = ref({
  username: '',
  password: ''
})
const phoneFormModel = ref({
  phone: '',
  verification: ''
})
const totalSecond = 60 // 总秒数
const second = ref(60) // 倒计时
let timer = null // 定时器id

const usernameLoginWay = ref(false)
const phoneLoginWay = ref(true)
const tempWayName = ref('账号密码')
// 切换登录方式
const changeLoginWay = () => {
  usernameLoginWay.value = !usernameLoginWay.value
  phoneLoginWay.value = !phoneLoginWay.value
}

// 校验规则
const rules = {
  username: [
    { required: true, message: '用户名即手机号', trigger: 'blur' },
    {
      pattern: /^1[3-9]\d{9}$/,
      message: '请输入正确的手机号',
      trigger: 'blur'
    }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    {
      pattern: /^\S{6,15}$/,
      message: '密码必须是6-15位的非空字符',
      trigger: 'blur'
    }
  ],
  phone: [
    { required: true, message: '请输入手机号', trigger: 'blur' },
    {
      pattern: /^1[3-9]\d{9}$/,
      message: '请输入正确的手机号',
      trigger: 'blur'
    }
  ],
  verification: [
    { required: true, message: '请输入验证码', trigger: 'blur' },
    {
      pattern: /^\d{6}$/,
      message: '请输入正确的验证码',
      trigger: 'blur'
    }
  ]
}

// 逻辑
const getCode = async () => {
  // 尝试校验表单
  if (!form.value) {
    ElMessage.error('表单错误')
    return
  }

  const valid = await form.value.validateField('phone')
  if (!valid) {
    // 如果phone验证失败，直接返回
    return
  }

  rotationVerificationView.value = true
}

// 组件卸载时清除定时器
onUnmounted(() => {
  if (timer) {
    clearInterval(timer)
  }
})

// 组件加载时从store加载信息
onMounted(() => {
  if (useStore.rememberMe) {
    usernameFormModel.value.username = useStore.username
    phoneFormModel.value.phone = useStore.phone
    rememberMe.value = useStore.rememberMe
  }
})

// 登录
const router = useRouter()
const login = async () => {
  if (!form.value) {
    ElMessage.error('表单错误')
    return
  }

  const valid = await form.value.validate()
  if (!valid) {
    return
  }

  // 记住我
  if (rememberMe.value) {
    if (phoneLoginWay.value) {
      useStore.setPhone(phoneFormModel.value.phone)
    } else {
      useStore.setUsername(usernameFormModel.value.username)
    }
    useStore.setRememberMe(true)
  } else {
    useStore.clearUserInfo()
  }

  if (usernameLoginWay.value) {
    rotationVerificationView.value = true
  } else {
    let loadingInstance = ElLoading.service({
      fullscreen: true,
      text: '正在登录...'
    })

    // 执行手机号登录逻辑
    if (phoneLoginWay.value) {
      try {
        let loginRes
        loginRes = await ServerSDK.Login(
          phoneFormModel.value.phone,
          phoneFormModel.value.verification
        )

        // 处理登录响应
        switch (loginRes) {
          case 1:
            ElMessage.success('登录成功')
            // 保存用户信息或执行其他操作...
            useStore.setToken(localStorage.getItem('jwt-token'))
            // 跳转到主页或其他页面
            router.push('/')
            break
          case -1:
            ElMessage.error('验证码已过期，请重新获取')
            break
          case -2:
            // 验证码错误
            ElMessage.error('验证码错误')
            break
          default:
            ElMessage.error('登录失败，请重试')
            break
        }
      } catch (error) {
        ElMessage.error(error.message || '登录请求失败')
      } finally {
        loadingInstance.close()
      }
    }
  }
}

const verificationFail = () => {
  rotationVerificationView.value = false
  ElMessage.error('验证失败')
}

const verificationSuccess = async () => {
  rotationVerificationView.value = false
  console.log('验证成功')
  // 手机号验证登录
  if (phoneLoginWay.value) {
    try {
      let SendSMSCodeRes = await ServerSDK.SendSMSCode(
        phoneFormModel.value.phone
      )
      switch (SendSMSCodeRes) {
        case 1:
          // 发送成功
          console.log('发送成功')
          ElMessage.success('发送成功')
          // 可以在这里调用开始倒计时的逻辑，如果有的话
          // 条件满足才能开启倒计时
          if (!timer && second.value === 60) {
            // 开启倒计时
            timer = setInterval(() => {
              second.value--

              if (second.value <= 0) {
                clearInterval(timer)
                timer = null
                second.value = 60
              }
            }, 1000)
          }
          break
        default:
          ElMessage.error('发送失败')
          break
      }
    } catch (error) {
      ElMessage.error(error.message || '发送验证码失败')
    }
  }
  // 账号密码登录
  else {
    let loadingInstance = ElLoading.service({
      fullscreen: true,
      text: '正在登录...'
    })
    try {
      let res = await ServerAPI.async_postRequest('LoginbyPassword', {
        session: localStorage.getItem('RVSession'),
        phone: usernameFormModel.value.username,
        password: usernameFormModel.value.password
      })

      if (res && res.code == 200) {
        ElMessage.success('登录成功')
        // 保存用户信息或执行其他操作...
        localStorage.removeItem('RVSession') // 登录成功后清除RVSession
        localStorage.setItem('jwt-token', res.data)
        localStorage.setItem('vipUser', res.isVIP)
        useStore.setToken(localStorage.getItem('jwt-token'))
        // 跳转到主页或其他页面
        router.push('/')
      } else {
        ElMessage.error('登录失败，请检查账号和密码是否错误')
      }
    } catch (error) {
      ElMessage.error(error.message || '登录请求失败')
    } finally {
      loadingInstance.close()
    }
  }
}

const handleForgotPassword = () => {
  ElMessage({
    message: '请通过手机验证登录然后修改密码',
    type: 'info'
  })
}
</script>

<template>
  <back-header pageTitle="登录"></back-header>

  <el-card class="login-page">
    <el-row>
      <el-col :span="24" class="form">
        <!-- 账号密码登录 -->
        <el-form
          v-if="usernameLoginWay"
          :model="usernameFormModel"
          :rules="rules"
          ref="form"
          size="large"
          autocomplete="off"
        >
          <el-form-item>
            <img
              src="@/assets/logo.png"
              alt="AiResume"
              style="width: 50px; margin-right: 10px"
            />
            <h1>AiResume</h1>
          </el-form-item>
          <el-form-item prop="username" label="登录账号">
            <el-input
              v-model="usernameFormModel.username"
              name="username"
              :prefix-icon="User"
              placeholder="请输入登录账号"
            ></el-input>
          </el-form-item>
          <el-form-item prop="password" label="登录密码">
            <el-input
              v-model="usernameFormModel.password"
              name="password"
              :prefix-icon="Lock"
              type="password"
              placeholder="请输入登录密码"
            ></el-input>
          </el-form-item>

          <el-form-item class="flex">
            <div class="flex">
              <el-checkbox v-model="rememberMe">记住我</el-checkbox>
              <el-link
                type="primary"
                :underline="false"
                @click="handleForgotPassword"
              >
                忘记密码？
              </el-link>
            </div>
          </el-form-item>
          <el-form-item class="loginButton">
            <el-button
              @click="login"
              class="button"
              type="primary"
              auto-insert-space
              >登录</el-button
            >
          </el-form-item>
          <el-form-item class="changeLoginWay">
            <el-link type="primary" :underline="false" @click="changeLoginWay">
              切换{{ tempWayName }}登录
            </el-link>
          </el-form-item>
        </el-form>

        <!-- 手机验证登录 -->
        <el-form
          v-else-if="phoneLoginWay"
          :model="phoneFormModel"
          :rules="rules"
          ref="form"
          size="large"
          autocomplete="off"
        >
          <el-form-item>
            <img
              src="@/assets/logo.png"
              alt="AiResume"
              style="width: 50px; margin-right: 10px"
            />
            <h1>AiResume</h1>
          </el-form-item>
          <el-form-item prop="phone" label="手机号">
            <el-input
              v-model="phoneFormModel.phone"
              name="phone"
              :prefix-icon="Iphone"
              placeholder="请输入手机号"
            ></el-input>
          </el-form-item>
          <el-form-item prop="verification" label="验证码">
            <el-col :span="15">
              <el-input
                v-model="phoneFormModel.verification"
                name="verification"
                :prefix-icon="Lock"
                placeholder="请输入验证码"
              ></el-input>
            </el-col>
            <el-col :span="6">
              <el-button
                type="info"
                @click="getCode"
                style="font-size: 12px; padding: 8px; margin: 0 0 0 10px"
              >
                {{
                  second === totalSecond ? '获取验证码' : second + '秒后重发'
                }}
              </el-button></el-col
            >
          </el-form-item>

          <el-form-item class="flex">
            <div class="flex">
              <el-checkbox v-model="rememberMe">记住我</el-checkbox>
            </div>
          </el-form-item>
          <el-form-item class="loginButton">
            <el-button
              @click="login"
              class="button"
              type="primary"
              auto-insert-space
              >登录</el-button
            >
          </el-form-item>
          <el-form-item class="changeLoginWay">
            <el-link type="primary" :underline="false" @click="changeLoginWay">
              切换{{ tempWayName }}登录
            </el-link>
          </el-form-item>
        </el-form>
      </el-col>
    </el-row>
  </el-card>

  <RotationVerification
    @fail="verificationFail"
    @success="verificationSuccess"
    v-if="rotationVerificationView"
  />
</template>

<style scoped>
.login-page {
  height: 70vh;
  background-color: #fff;
  margin: 30px 0 0 0;

  .form {
    display: flex;
    flex-direction: column;
    justify-content: center;
    user-select: none;

    .title {
      margin: 0 auto;
    }

    .button {
      width: 100%;
    }

    .flex {
      width: 100%;
      display: flex;
      justify-content: space-between;
    }

    /* .el-form-item {
      margin-bottom: 10px;
    } */
    .loginButton {
      margin-bottom: 0px;
    }
  }
}
</style>
