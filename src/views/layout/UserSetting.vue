// eslint-disable-next-line vue/multi-word-component-names
<template>
  <div class="body">
    <back-header pageTitle="修改密码"></back-header>

    <div class="container">
      <div class="forget-password-form">
        <el-form
          :model="forgetPasswordForm"
          :rules="forgetPasswordRules"
          ref="forgetPasswordFormRef"
          label-width="100px"
          class="demo-forgetPasswordForm"
          label-position="top"
        >
          <el-form-item label="新密码" prop="password">
            <el-input
              v-model="forgetPasswordForm.password"
              show-password
            ></el-input>
          </el-form-item>
          <el-button
            :loading="loading"
            type="primary"
            @click="submitForgetPassword"
            >提交</el-button
          >
        </el-form>
      </div>
    </div>
  </div>
</template>

<script>
import ServerAPI from '@/utils/ServerAPI'

// import { ArrowLeft } from '@element-plus/icons-vue'
export default {
  name: 'UserSetting',
  data() {
    return {
      forgetPasswordForm: {
        password: ''
      },
      forgetPasswordRules: {
        password: [
          // 6~20位密码，且不为空
          { required: true, message: '请输入密码', trigger: 'blur' },
          {
            min: 6,
            max: 20,
            message: '密码长度在 6 到 20 个字符',
            trigger: 'blur'
          },
          {
            trigger: 'blur',
            validator: (rule, value, callback) => {
              var passwordreg =
                /(?=.*\d)(?=.*[a-zA-Z])(?=.*[^a-zA-Z0-9]).{6,20}/
              if (!passwordreg.test(value)) {
                callback(
                  new Error('密码必须由数字、字母、特殊字符组合,请输入6-20位')
                )
              } else {
                callback()
              }
            }
          }
        ]
      },
      loading: false
    }
  },
  methods: {
    submitForgetPassword() {
      // 表单验证
      this.$refs.forgetPasswordFormRef.validate(async (valid) => {
        if (valid && !this.loading) {
          this.loading = true // 禁用按钮
          // 调用接口提交新密码
          let res = await ServerAPI.async_postRequest('SetUserPassword', {
            password: this.forgetPasswordForm.password
          })
          if (res && res.code == 200) {
            this.$message.success('修改密码成功')
            this.$router.push('/user')
            this.loading = false
          } else {
            this.$message.error('修改密码失败')
            this.loading = false
          }
        } else {
          console.log('验证失败')
        }
      })
    },
    onBack() {
      this.$router.push('/layout/user') // 使用 Vue Router 的 push 方法导航到登录页面
    }
  }
}
</script>

<style scoped>
.container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 80vh; /* 修改为 vh 单位以适应视口高度 */
  background-color: #ffffff;
}

.forget-password-form {
  padding: 25px;
  background: #ffffff;
  border-radius: 10px;
  box-shadow: 0 4px 16px 0 rgba(0, 0, 0, 0.1); /* 加深阴影以增强层次感 */
  width: 100%;
  max-width: 400px; /* 限制最大宽度以适应不同屏幕 */
}

.el-form-item {
  margin-bottom: 24px; /* 增加间距以改善布局 */
}

.el-input {
  border-radius: 20px; /* 维持圆角以保持一致性 */
  border: 1px solid #dcdfe6; /* 增加边框以提高对比度 */
}

.el-input:focus {
  border-color: #409eff; /* 输入框聚焦时的边框颜色 */
}

.el-button {
  width: 100%;
  border-radius: 20px;
  padding: 10px 0;
  font-size: 16px; /* 增加字体大小以提高可读性 */
}

.el-button[type='primary'] {
  background-color: #409eff;
  border-color: #409eff;
}

.el-button[type='primary']:hover {
  background-color: #2979ff;
  border-color: #2979ff;
}

.header {
  background-color: #ffffff; /* 为页头添加背景色以与按钮颜色一致 */
  color: #000000; /* 页头的文本颜色 */
  padding: 10px 20px; /* 调整页头的内边距 */
  border-radius: 0; /* 页头不需要圆角 */
}
</style>
