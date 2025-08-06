<template>
  <BackHeader pageTitle="招聘直通车"></BackHeader>

  <el-form :inline="true" class="job-form">
    <el-form-item>
      <el-input v-model="query" placeholder="请输入职业关键词"></el-input>
    </el-form-item>
    <el-form-item>
      <el-button type="primary" @click="searchJob('zhipin')">搜索</el-button>
    </el-form-item>
  </el-form>

  <div class="cards-container">
    <el-card
      v-for="recruit_website in recruit_websites"
      :key="recruit_website.id"
      class="site-card"
    >
      <template v-slot:header>
        <div class="site-header">
          <el-image
            class="site-logo"
            :src="recruit_website.image_url"
            fit="contain"
          />
        </div>
      </template>
      <div class="site-actions">
        <el-button type="primary" @click="toResumePage">我的简历</el-button>
        <el-button
          type="success"
          @click="searchJob(recruit_website.baseUrls_name)"
        >
          搜索
        </el-button>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserResumeInfoStore } from '@/stores'

import BackHeader from '@/components/BackHeader.vue'
import bossImage from '@/assets/Boss直聘.png'
import job51Image from '@/assets/前程无忧.png'
import zhilianImage from '@/assets/智联招聘.png'
import liepinImage from '@/assets/猎聘.png'
import yingcaiImage from '@/assets/英才.png'

const router = useRouter()
const userStore = useUserResumeInfoStore()

const query = ref(userStore.userResumeInfo.willingJob)

const toResumePage = () => {
  router.push('/resume')
}

const searchJob = (site) => {
  const baseUrls = {
    zhipin: 'https://www.zhipin.com/web/geek/job?query=',
    '51job': 'https://we.51job.com/pc/search?keyword=',
    zhilian: 'https://sou.zhaopin.com/?jl=530&kw=',
    liepin:
      'https://www.liepin.com/zhaopin/?inputFrom=www_index&workYearCode=0&key=',
    yingcai: 'https://www.800hr.com/so/kw'
  }
  const url = baseUrls[site] + encodeURIComponent(query.value)
  window.open(url, '_blank')
}

const recruit_websites = [
  {
    id: 1,
    title: 'Boss直聘',
    baseUrls_name: 'zhipin',
    image_url: bossImage
  },
  {
    id: 2,
    title: '前程无忧',
    baseUrls_name: '51job',
    image_url: job51Image
  },
  {
    id: 3,
    title: '智联招聘',
    baseUrls_name: 'zhilian',
    image_url: zhilianImage
  },
  {
    id: 4,
    title: '猎聘',
    baseUrls_name: 'liepin',
    image_url: liepinImage
  },
  {
    id: 5,
    title: '英才网联',
    baseUrls_name: 'yingcai',
    image_url: yingcaiImage
  }
]
</script>

<style scoped>
.job-form {
  display: flex;
  justify-content: center;
  margin: 20px;
}

.cards-container {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 20px;
}

.site-card {
  width: 250px;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 10px;
}

.site-header {
  display: flex;
  align-items: center;
}

.site-logo {
  width: 100%;
  height: auto;
}

.site-actions {
  display: flex;
  align-items: center;
  gap: 28px;
  /* margin-top: 10px; */
  margin: 0;
  padding: 0;
}
</style>
