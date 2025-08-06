import ServerSDK from '@/utils/ServerSDK'
import { createRouter, createWebHashHistory } from 'vue-router'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      // 登录页
      path: '/login',
      component: () => import('@/views/login/LoginPage.vue')
    },
    {
      // 进入首界面
      path: '/',
      component: () => import('@/views/layout/LayoutContainer.vue'),
      redirect: '/home',
      children: [
        {
          // 首页
          path: '/home',
          component: () => import('@/views/layout/HomePage.vue'),
          children: []
        },
        {
          // 我的
          path: '/user',
          component: () => import('@/views/layout/UserPage.vue')
        }
      ]
    },
    {
      // 设置
      path: '/user-setting',
      component: () => import('@/views/layout/UserSetting.vue')
    },
    {
      // 常见问题
      path: '/uesr-commonquestions',
      component: () => import('@/views/layout/CommonQuestions.vue')
    },
    {
      // 招聘直通车
      path: '/user-recruit',
      component: () => import('@/views/layout/UserRecruit.vue')
    },
    {
      // 制作简历
      path: '/resume',
      component: () => import('@/views/content/ResumePage.vue')
    },
    {
      // 简历模板
      path: '/resumeTemplate',
      component: () => import('@/views/content/ResumeTemplatePage.vue')
    },
    {
      // 文档模板
      path: '/worldTemplate',
      component: () => import('@/views/content/WorldTemplatePage.vue')
    },
    {
      // 简历预览
      path: '/resumePreview',
      component: () => import('@/views/content/ResumePreview.vue'),
      redirect: '/resumePreview/temp1',
      children: [
        {
          // 模板1
          path: '/resumePreview/temp1',
          component: () => import('@/views/resumeTemplate/ResumeTemp1.vue')
        },
        {
          // 模板2
          path: '/resumePreview/temp2',
          component: () => import('@/views/resumeTemplate/ResumeTemp2.vue')
        },
        {
          // 模板3
          path: '/resumePreview/temp3',
          component: () => import('@/views/resumeTemplate/ResumeTemp3.vue')
        },
        {
          // 模板4
          path: '/resumePreview/temp4',
          component: () => import('@/views/resumeTemplate/ResumeTemp4.vue')
        },
        {
          // 模板5
          path: '/resumePreview/temp5',
          component: () => import('@/views/resumeTemplate/ResumeTemp5.vue')
        },
        {
          // 模板6
          path: '/resumePreview/temp6',
          component: () => import('@/views/resumeTemplate/ResumeTemp6.vue')
        },
        {
          // 模板7
          path: '/resumePreview/temp7',
          component: () => import('@/views/resumeTemplate/ResumeTemp7.vue')
        },
        {
          // 模板8
          path: '/resumePreview/temp8',
          component: () => import('@/views/resumeTemplate/ResumeTemp8.vue')
        }
      ]
    },
    {
      // 图片切边增强
      path: '/ImageTrimEnhance',
      component: () => import('@/views/content/ImageTrimEnhance.vue')
    },
    {
      // 文字识别
      path: '/OCR',
      component: () => import('@/views/content/OCR.vue')
    },
    {
      // 身份证识别
      path: '/IdentifyIDCard',
      component: () => import('@/views/content/IdentifyIDCard.vue')
    }
  ]
})

// 导航守卫+登录访问拦截
router.beforeEach((to) => {
  // 如果没有token, 且访问的是非登录页，拦截到登录，其他情况正常放行

  // 在路由跳转前开始显示loading效果
  ElLoading.service({
    lock: true,
    text: '加载中...'
  })

  if (
    to.path !== '/home' &&
    to.path !== '/user' &&
    to.path !== '/login' &&
    !ServerSDK.IsLogin()
  ) {
    return '/login'
  }

  // if (
  //   to.path !== '/home' &&
  //   to.path !== '/user' &&
  //   to.path !== '/login' &&
  //   !ServerSDK.IsVip()
  // ) {
  //   ElMessage.error('请先成为会员')
  //   return '/user'
  // }
})

// 使用 afterEach 钩子来关闭 loading 效果
router.afterEach(() => {
  ElLoading.service().close() // 关闭loading效果
})

export default router
