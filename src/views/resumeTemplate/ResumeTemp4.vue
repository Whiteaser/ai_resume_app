<template>
  <el-row class="container">
    <el-col class="right">
      <el-col :span="24" class="header-first"></el-col>
      <el-col class="header-container">
        <el-col :span="12" class="header-small"></el-col>
      </el-col>
      <el-row style="color: rgb(88, 115, 126); margin-bottom: 5px">
        <el-col
          v-if="resumeInfo.name"
          :span="7"
          style="font-size: 20px; font-weight: bold"
        >
          {{ resumeInfo.name }}
        </el-col>
      </el-row>
      <el-row>
        <!-- 头像,基本信息,联系方式,职业技能,兴趣爱好 -->
        <el-col :span="24" class="left-message">
          <!-- 基本信息 -->
          <el-row>
            <el-col
              :span="18"
              v-if="
                resumeInfo.gender ||
                resumeInfo.age ||
                resumeInfo.nation ||
                resumeInfo.nativePlace ||
                resumeInfo.politicalStatus
              "
            >
              <el-col :span="24">
                <div
                  style="
                    width: 100%;
                    background-color: gray;
                    height: 2px;
                    margin: 1px 0;
                    border-radius: 15px;
                  "
                ></div>
              </el-col>
              <el-row>
                <el-col v-if="resumeInfo.gender" :span="12">
                  <p>性别：{{ resumeInfo.gender }}</p>
                </el-col>
                <el-col v-if="resumeInfo.nation" :span="12">
                  <p>民族：{{ resumeInfo.nation }}</p>
                </el-col>
              </el-row>

              <el-row>
                <el-col v-if="resumeInfo.livePlace" :span="12">
                  <p>现居：{{ resumeInfo.livePlace }}</p>
                </el-col>
                <el-col v-if="resumeInfo.politicalStatus" :span="12">
                  <p>政治面貌：{{ resumeInfo.politicalStatus }}</p>
                </el-col>
              </el-row>

              <el-row>
                <el-col v-if="resumeInfo.phone" :span="12">
                  <p>电话：{{ resumeInfo.phone }}</p>
                </el-col>
                <el-col v-if="resumeInfo.email" :span="12">
                  <p>邮箱：{{ resumeInfo.email }}</p>
                </el-col>
              </el-row>
              <el-row>
                <el-col v-if="resumeInfo.willingJob" :span="12">
                  <p>求职意向：{{ resumeInfo.willingJob }}</p>
                </el-col>
                <el-col v-if="resumeInfo.willingSalary" :span="12">
                  <p>期望薪资：{{ resumeInfo.willingSalary }}</p>
                </el-col>
              </el-row>
            </el-col>

            <!-- 头像 -->
            <el-col :span="6">
              <el-row
                v-if="resumeInfo.identification"
                class="identification centre"
              >
                <img class="avatar" :src="resumeInfo.identification" alt="" />
              </el-row>

              <el-row class="centre" style="margin-bottom: 7px"> </el-row>
            </el-col>
          </el-row>
          <!-- 教育经历 -->
          <el-row
            v-if="
              Object.values(resumeInfo.educationExperience)
                .slice(1)
                .some((value) => value !== '')
            "
          >
            <el-col class="rightTitle" :span="6">
              <el-icon class="icon"><School /></el-icon>
              <h3>教育经历</h3>
            </el-col>
            <el-col :span="18" class="line-container">
              <div class="linetwo"></div>
            </el-col>
            <el-col
              v-if="
                resumeInfo.educationExperience.date1 ||
                resumeInfo.educationExperience.date2
              "
              :span="24"
            >
              • 时间：
              {{ formatDateString(resumeInfo.educationExperience.date1) }}-{{
                formatDateString(resumeInfo.educationExperience.date2)
              }}
            </el-col>
            <el-col
              v-if="resumeInfo.educationExperience.chooseSelect"
              :span="8"
            >
              • 学历：
              {{ resumeInfo.educationExperience.chooseSelect }}
            </el-col>
            <el-col v-if="resumeInfo.educationExperience.labelFirst" :span="24">
              • 学校名称：
              {{ resumeInfo.educationExperience.labelFirst }}
            </el-col>
            <el-col
              v-if="resumeInfo.educationExperience.labelSecond"
              :span="24"
            >
              • 专业名称：
              {{ resumeInfo.educationExperience.labelSecond }}
            </el-col>
            <el-col
              v-if="resumeInfo.educationExperience.experienceDescription"
              :span="24"
            >
              • 经历描述：
              {{ resumeInfo.educationExperience.experienceDescription }}
            </el-col>
          </el-row>

          <!-- 在校经历 -->
          <el-row
            v-if="
              Object.values(resumeInfo.schoolExperience)
                .slice(1)
                .some((value) => value !== '')
            "
          >
            <el-col class="rightTitle" :span="6">
              <el-icon class="icon"><Calendar /></el-icon>
              <h3>在校经历</h3>
            </el-col>
            <el-col :span="18" class="line-container">
              <div class="linetwo"></div>
            </el-col>
            <el-col
              v-if="
                resumeInfo.schoolExperience.date1 ||
                resumeInfo.schoolExperience.date2
              "
              :span="24"
            >
              • 时间：
              {{ formatDateString(resumeInfo.schoolExperience.date1) }}-{{
                formatDateString(resumeInfo.schoolExperience.date2)
              }}
            </el-col>
            <el-col v-if="resumeInfo.schoolExperience.labelFirst" :span="24">
              • 经历名称：
              {{ resumeInfo.schoolExperience.labelFirst }}
            </el-col>
            <el-col
              v-if="resumeInfo.schoolExperience.experienceDescription"
              :span="24"
            >
              • 经历描述：
              {{ resumeInfo.schoolExperience.experienceDescription }}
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
            <el-col class="rightTitle" :span="6">
              <el-icon class="icon"><Monitor /></el-icon>
              <h3>实习经历</h3>
            </el-col>
            <el-col :span="18" class="line-container">
              <div class="linetwo"></div>
            </el-col>
            <el-col
              v-if="
                resumeInfo.internshipExperience.date1 ||
                resumeInfo.internshipExperience.date2
              "
              :span="24"
            >
              • 时间：
              {{ formatDateString(resumeInfo.internshipExperience.date1) }}-{{
                formatDateString(resumeInfo.internshipExperience.date2)
              }}
            </el-col>
            <el-col
              v-if="resumeInfo.internshipExperience.labelFirst"
              :span="24"
            >
              • 公司名称：
              {{ resumeInfo.internshipExperience.labelFirst }}
            </el-col>
            <el-col
              v-if="resumeInfo.internshipExperience.labelFirst"
              :span="24"
            >
              • 公司职位：
              {{ resumeInfo.internshipExperience.labelSecond }}
            </el-col>
            <el-col
              v-if="resumeInfo.internshipExperience.experienceDescription"
              :span="24"
            >
              • 经历描述：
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
            <el-col class="rightTitle" :span="6">
              <el-icon class="icon"><FolderRemove /></el-icon>
              <h3>项目经历</h3>
            </el-col>
            <el-col :span="18" class="line-container">
              <div class="linetwo"></div>
            </el-col>
            <el-col
              v-if="
                resumeInfo.projectExperience.date1 ||
                resumeInfo.projectExperience.date2
              "
              :span="24"
            >
              • 时间：
              {{ formatDateString(resumeInfo.projectExperience.date1) }}-{{
                formatDateString(resumeInfo.projectExperience.date2)
              }}
            </el-col>
            <el-col v-if="resumeInfo.projectExperience.labelFirst" :span="24">
              • 项目名称：
              {{ resumeInfo.projectExperience.labelFirst }}
            </el-col>
            <el-col
              v-if="resumeInfo.projectExperience.experienceDescription"
              :span="24"
            >
              • 经历描述：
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
            <el-col class="rightTitle" :span="6">
              <el-icon class="icon"><TrophyBase /></el-icon>
              <h3>获奖证书</h3>
            </el-col>
            <el-col :span="18" class="line-container">
              <div class="linetwo"></div>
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
            <el-col class="rightTitle" :span="6">
              <el-icon class="icon"><UserFilled /></el-icon>
              <h3>自我评价</h3>
            </el-col>
            <el-col :span="18" class="line-container">
              <div class="linetwo"></div>
            </el-col>
            <el-col :span="24">{{ resumeInfo.selfAssessment }}</el-col>
          </el-row>
        </el-col>
      </el-row>
    </el-col>

    <el-col class="header-container">
      <el-col :span="12" class="header-low"></el-col>
    </el-col>
    <el-col :span="24" class="header"></el-col>
  </el-row>
</template>

<script setup>
import { defineProps } from 'vue'
import {
  School,
  TrophyBase,
  FolderRemove,
  UserFilled,
  Monitor,
  Calendar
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

<style scoped>
.container {
  padding: 10px;
  height: calc(320px * 1.414);
  overflow: hidden;
  .header-container {
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .header {
    border-top: 6px solid rgb(69, 69, 69);
    border-top-left-radius: 10px;
    border-top-right-radius: 10px;
  }
  /* 下方短的 */
  .header-low {
    border-top: 6px solid rgb(69, 69, 69);
    border-top-left-radius: 500px;
    border-top-right-radius: 500px;
  }
  .centre {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }
  .linetwo {
    border-top: 2px solid #000; /* Adjust the style as needed */
    width: 100%; /* Ensures the line spans the width of the container */
    margin-top: 10px;
  }
  .right {
    padding: 0px 10px;
    height: calc(300px * 1.414);
    overflow: hidden;
    height: 100%;
    font-size: 5px;

    .decorate_bar {
      background-color: rgb(88, 115, 126);
      border-radius: 25px;
      height: 7vw;
      width: 2px;
    }
    .header-container {
      display: flex;
      justify-content: center;
      align-items: center;
    }
    .header-first {
      border-bottom: 6px solid rgb(69, 69, 69);
      border-bottom-left-radius: 10px;
      border-bottom-right-radius: 10px;
    }
    /* 上方短的 */
    .header-small {
      border-bottom: 6px solid rgb(69, 69, 69);
      border-bottom-left-radius: 500px;
      border-bottom-right-radius: 500px;
    }
  }
  h3 {
    font-size: 8px;
    font-weight: 600;
    margin: 0 0 0 0;
  }

  .decorate {
    position: relative;
    left: 5px;
    font-size: 8px;
    width: 4px;
    font-weight: 600;
    margin: 0;
    background-color: rgb(59, 101, 118);
    transform: skew(-20deg);
    color: rgb(88, 115, 126);
  }

  .rightTitle {
    position: relative;
    background-color: rgb(69, 69, 69);
    color: #fff;
    height: 13px;
    line-height: 15px;
    margin: 5px 0 5px 0;
    display: flex;
    align-items: center; /* 垂直居中对齐 */
  }
  .rightTitle::before {
    content: ''; /* 必须有内容 */
    position: absolute; /* 相对于 .rightTitle 定位 */
    top: 0;
    right: 0;
    width: 0;
    height: 0;
    border-style: solid;
    border-width: 0 12px 15px 0; /* 调整这些值可以改变三角形的大小和角度 */
    border-color: transparent white transparent transparent;
  }
  .icon {
    font-size: 10px; /* 设置图标大小 */
    color: #ffffff; /* 设置图标颜色 */
    margin-right: 5px; /* 设置图标与文本之间的右边距 */
    margin-left: 5px;
  }

  .identification {
    /* margin: 0 0 10px 0; */

    .avatar {
      margin-top: 10px;
      width: 50px;
      height: 70px;
    }
  }
}
</style>
