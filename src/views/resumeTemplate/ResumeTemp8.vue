<script setup>
import { defineProps } from 'vue'
import {
  UserFilled,
  Checked,
  Platform,
  TrendCharts,
  Briefcase
} from '@element-plus/icons-vue'
defineProps({
  resumeInfo: {
    type: Object
  }
})

//转换日期格式
function formatDateString(dateStr) {
  const date = new Date(dateStr)

  const year = date.getFullYear()
  const month = date.getMonth() + 1
  const day = date.getDate()

  return `${year}.${month}.${day}`
}
</script>

<template>
  <el-row class="content">
    <!-- 左侧 -->
    <el-col :span="7" class="left">
      <el-row v-if="resumeInfo.identification" class="identification centre">
        <img class="avatar" :src="resumeInfo.identification" alt="" />
      </el-row>
      <el-row v-if="resumeInfo.name" class="centre name">{{
        resumeInfo.name
      }}</el-row>
      <el-row class="centre">
        <el-col v-if="resumeInfo.willingJob" :span="24">
          <p>求职意向：{{ resumeInfo.willingJob }}</p>
        </el-col>
      </el-row>
      <!-- 基本信息 -->
      <el-row
        v-if="
          resumeInfo.gender ||
          resumeInfo.age ||
          resumeInfo.nation ||
          resumeInfo.nativePlace ||
          resumeInfo.politicalStatus
        "
      >
        <el-col :span="24" class="bordered">
          <h3>基本信息</h3>
        </el-col>
        <el-col v-if="resumeInfo.age" :span="24">
          <p>年龄：{{ resumeInfo.age }}</p>
        </el-col>
        <el-col v-if="resumeInfo.politicalStatus" :span="24">
          <p>政治面貌：{{ resumeInfo.politicalStatus }}</p>
        </el-col>
        <el-col v-if="resumeInfo.livePlace" :span="24">
          <p>现居：{{ resumeInfo.livePlace }}</p>
        </el-col>
      </el-row>
      <!-- 联系方式 -->
      <el-row v-if="resumeInfo.phone || resumeInfo.email" class="leftTitle">
        <el-col :span="24" class="bordered">
          <h3>联系方式</h3>
        </el-col>

        <el-col v-if="resumeInfo.phone" :span="24">
          <p>电话：{{ resumeInfo.phone }}</p>
        </el-col>
        <el-col v-if="resumeInfo.email" :span="24">
          <p>邮箱：{{ resumeInfo.email }}</p>
        </el-col>
      </el-row>
    </el-col>

    <!-- 右侧 -->
    <el-col :span="17" class="right">
      <!-- 教育经历 -->
      <el-row
        v-if="
          Object.values(resumeInfo.educationExperience)
            .slice(1)
            .some((value) => value !== '')
        "
      >
        <el-col class="rightTitle" :span="24">
          <h3>
            <el-icon><Briefcase /></el-icon>教育经历
          </h3>
        </el-col>
        <el-col
          v-if="
            resumeInfo.educationExperience.date1 ||
            resumeInfo.educationExperience.date2
          "
          :span="16"
        >
          时间：
          {{ formatDateString(resumeInfo.educationExperience.date1) }}-{{
            formatDateString(resumeInfo.educationExperience.date2)
          }}
        </el-col>
        <el-col v-if="resumeInfo.educationExperience.chooseSelect" :span="8">
          学历：
          {{ resumeInfo.educationExperience.chooseSelect }}
        </el-col>
        <el-col v-if="resumeInfo.educationExperience.labelFirst" :span="24">
          学校名称：
          {{ resumeInfo.educationExperience.labelFirst }}
        </el-col>
        <el-col v-if="resumeInfo.educationExperience.labelSecond" :span="24">
          专业名称：
          {{ resumeInfo.educationExperience.labelSecond }}
        </el-col>
        <el-col
          v-if="resumeInfo.educationExperience.experienceDescription"
          :span="24"
        >
          经历描述：
          {{ resumeInfo.educationExperience.experienceDescription }}
        </el-col>
      </el-row>

      <!-- 实习经历 -->
      <el-row
        v-if="
          Object.values(resumeInfo.internshipExperience)
            .slice(1)
            .some((value) => value !== '')
        "
      >
        <el-col class="rightTitle" :span="24">
          <h3>
            <el-icon><TrendCharts /></el-icon>实习经历
          </h3>
        </el-col>
        <el-col
          v-if="
            resumeInfo.internshipExperience.date1 ||
            resumeInfo.internshipExperience.date2
          "
          :span="24"
        >
          时间：
          {{ formatDateString(resumeInfo.internshipExperience.date1) }}-{{
            formatDateString(resumeInfo.internshipExperience.date2)
          }}
        </el-col>
        <el-col v-if="resumeInfo.internshipExperience.labelFirst" :span="24">
          公司名称：
          {{ resumeInfo.internshipExperience.labelFirst }}
        </el-col>
        <el-col v-if="resumeInfo.internshipExperience.labelFirst" :span="24">
          公司职位：
          {{ resumeInfo.internshipExperience.labelSecond }}
        </el-col>
        <el-col
          v-if="resumeInfo.internshipExperience.experienceDescription"
          :span="24"
        >
          经历描述：
          {{ resumeInfo.internshipExperience.experienceDescription }}
        </el-col>
      </el-row>

      <!-- 项目经历 -->
      <el-row
        v-if="
          Object.values(resumeInfo.projectExperience)
            .slice(1)
            .some((value) => value !== '')
        "
      >
        <el-col class="rightTitle" :span="24">
          <h3>
            <el-icon><Platform /></el-icon>
            项目经历
          </h3>
        </el-col>
        <el-col
          v-if="
            resumeInfo.projectExperience.date1 ||
            resumeInfo.projectExperience.date2
          "
          :span="24"
        >
          时间：
          {{ formatDateString(resumeInfo.projectExperience.date1) }}-{{
            formatDateString(resumeInfo.projectExperience.date2)
          }}
        </el-col>
        <el-col v-if="resumeInfo.projectExperience.labelFirst" :span="24">
          项目名称：
          {{ resumeInfo.projectExperience.labelFirst }}
        </el-col>
        <el-col
          v-if="resumeInfo.projectExperience.experienceDescription"
          :span="24"
        >
          经历描述：
          {{ resumeInfo.projectExperience.experienceDescription }}
        </el-col>
      </el-row>

      <!-- 获奖证书 -->
      <el-row
        v-if="
          Object.values(resumeInfo.certificates)
            .slice(1)
            .some((value) => value !== '')
        "
      >
        <el-col class="rightTitle" :span="24">
          <h3>
            <el-icon><Checked /></el-icon>获奖证书
          </h3>
        </el-col>
        <el-col v-if="resumeInfo.certificates.labelFirst" :span="12">
          {{ resumeInfo.certificates.labelFirst }}
        </el-col>
        <el-col v-if="resumeInfo.certificates.labelSecond" :span="12">
          {{ resumeInfo.certificates.labelSecond }}
        </el-col>
        <el-col v-if="resumeInfo.certificates.labelThird" :span="12">
          {{ resumeInfo.certificates.labelThird }}
        </el-col>
        <el-col v-if="resumeInfo.certificates.labelFourth" :span="12">
          {{ resumeInfo.certificates.labelFourth }}
        </el-col>
        <el-col v-if="resumeInfo.certificates.labelFifth" :span="12">
          {{ resumeInfo.certificates.labelFifth }}
        </el-col>
        <el-col v-if="resumeInfo.certificates.labelSixth" :span="12">
          {{ resumeInfo.certificates.labelSixth }}
        </el-col>
        <el-col v-if="resumeInfo.certificates.labelSeventh" :span="12">
          {{ resumeInfo.certificates.labelSeventh }}
        </el-col>
        <el-col v-if="resumeInfo.certificates.labelEighth" :span="12">
          {{ resumeInfo.certificates.labelEighth }}
        </el-col>
        <el-col v-if="resumeInfo.certificates.labelNinth" :span="12">
          {{ resumeInfo.certificates.labelNinth }}
        </el-col>
        <el-col v-if="resumeInfo.certificates.labelTenth" :span="12">
          {{ resumeInfo.certificates.labelTenth }}
        </el-col>
      </el-row>

      <!-- 自我评价 -->
      <el-row v-if="resumeInfo.selfAssessment" class="selfAssessment">
        <el-col :span="24">
          <h3 class="rightTitle">
            <el-icon><UserFilled /></el-icon> 自我评价
          </h3>
        </el-col>
        <el-col :span="24">{{ resumeInfo.selfAssessment }}</el-col>
      </el-row>
    </el-col>
  </el-row>
</template>

<style scoped>
.content {
  padding: 10px;
  height: calc(320px * 1.414);
  overflow: hidden;

  .centre {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }

  .left {
    background-color: rgb(231, 50, 50);
    color: #fff;
    padding: 10px 5px;
    height: 100%;
    font-size: 5px;

    p {
      margin: 1px 0;
    }

    h3 {
      margin: 0px 0px 0px 0px;
    }

    .identification {
      margin: 0 0 10px 0;

      .avatar {
        width: 50px;
        height: 70px;
      }
    }

    .name {
      font-size: 12px;
      font-weight: 600;
      margin: 0 0 5px 0;
    }
    .bordered {
      border: 1px solid #fff;
      padding: 2px;
    }

    .leftTitle {
      margin: 20px 0 0 0;
    }
  }

  .right {
    padding: 0px 10px;
    font-size: 5px;
    height: calc(300px * 1.414);
    overflow: hidden;

    h3 {
      font-size: 8px;
      font-weight: 600;
      margin: 0 0 5px 0;
    }

    .rightTitle {
      border: 2px solid rgb(231, 50, 50); /* 红色边框 */
      padding-left: 5px;
      color: #000; /* 黑字 */
      background-color: #fff; /* 白色背景 */
      height: 18px;
      line-height: 18px; /* 调整行高以垂直居中 */
      margin: 5px 0;
      position: relative; /* 添加相对定位，使伪元素相对于该元素定位 */
    }

    .rightTitle el-icon {
      position: absolute; /* 图标绝对定位 */
      top: 50%; /* 图标垂直居中 */
      transform: translateY(-50%); /* 图标垂直居中 */
    }
  }
}
</style>
