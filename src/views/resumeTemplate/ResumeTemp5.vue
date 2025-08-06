<template>
  <el-row class="container">
    <!-- 左边 -->
    <el-col :span="9" class="left">
      <el-row>
        <!-- 装饰条 -->
        <el-col :offset="2" :span="2">
          <div class="decorate_bar centre"></div>
        </el-col>
        <!-- 头像,基本信息,联系方式,职业技能,兴趣爱好 -->
        <el-col :span="20" class="left-message">
          <el-row
            v-if="resumeInfo.identification"
            class="identification centre"
          >
            <img class="avatar" :src="resumeInfo.identification" alt="" />
          </el-row>
          <el-row v-if="resumeInfo.name" class="centre name">
            {{ resumeInfo.name }}
          </el-row>
          <el-row class="centre" style="margin-bottom: 7px">
            <el-col v-if="resumeInfo.willingJob" :span="24">
              <p>求职意向：{{ resumeInfo.willingJob }}</p>
            </el-col>
            <el-col v-if="resumeInfo.willingSalary" :span="24">
              <p>期望薪资：{{ resumeInfo.willingSalary }}</p>
            </el-col>
            <el-col v-if="resumeInfo.willingCity" :span="24">
              <p>工作地点：{{ resumeInfo.willingCity }}</p>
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
            style="margin-bottom: 10px"
          >
            <el-col :span="12">
              <h3>基本信息</h3>
            </el-col>
            <el-col :span="24">
              <div
                style="
                  width: 50%;
                  background-color: gray;
                  height: 3px;
                  margin: 1px 0;
                  border-radius: 15px;
                "
              ></div>
            </el-col>
            <el-col v-if="resumeInfo.gender" :span="12">
              <p>性别：{{ resumeInfo.gender }}</p>
            </el-col>
            <el-col v-if="resumeInfo.nation" :span="12">
              <p>民族：{{ resumeInfo.nation }}</p>
            </el-col>
            <el-col :span="24">
              <div
                style="
                  width: 100%;
                  background-color: gray;
                  height: 1px;
                  margin: 2px 0;
                  border-radius: 15px;
                "
              ></div>
            </el-col>
            <el-col v-if="resumeInfo.politicalStatus" :span="24">
              <p>政治面貌：{{ resumeInfo.politicalStatus }}</p>
            </el-col>
            <el-col :span="24">
              <div
                style="
                  width: 100%;
                  background-color: gray;
                  height: 1px;
                  margin: 2px 0;
                  border-radius: 15px;
                "
              ></div>
            </el-col>
            <el-col v-if="resumeInfo.nativePlace" :span="24">
              <p>籍贯：{{ resumeInfo.nativePlace }}</p>
            </el-col>
            <el-col :span="24">
              <div
                style="
                  width: 100%;
                  background-color: gray;
                  height: 1px;
                  margin: 2px 0;
                  border-radius: 15px;
                "
              ></div>
            </el-col>
            <el-col v-if="resumeInfo.livePlace" :span="24">
              <p>现居：{{ resumeInfo.livePlace }}</p>
            </el-col>
          </el-row>

          <!-- 联系方式 -->
          <el-row
            v-if="resumeInfo.phone || resumeInfo.email"
            class="leftTitle"
            style="margin-bottom: 10px"
          >
            <el-col :span="12">
              <h3>联系方式</h3>
            </el-col>
            <el-col :span="24">
              <div
                style="
                  width: 50%;
                  background-color: gray;
                  height: 3px;
                  margin: 1px 0;
                  border-radius: 15px;
                "
              ></div>
            </el-col>
            <el-col v-if="resumeInfo.phone" :span="24">
              <p>电话：{{ resumeInfo.phone }}</p>
            </el-col>
            <el-col v-if="resumeInfo.email" :span="24">
              <p>邮箱：{{ resumeInfo.email }}</p>
            </el-col>
          </el-row>

          <!-- 职业技能 -->
          <el-row
            v-if="
              Object.values(resumeInfo.vocationalSkills)
                .slice(1)
                .some((value) => value !== '')
            "
            class="leftTitle"
            style="margin-bottom: 10px"
          >
            <el-col :span="12">
              <h3>职业技能</h3>
            </el-col>
            <el-col :span="24">
              <div
                style="
                  width: 50%;
                  background-color: gray;
                  height: 3px;
                  margin: 1px 0;
                  border-radius: 15px;
                "
              ></div>
            </el-col>
            <el-col v-if="resumeInfo.vocationalSkills.labelFirst" :span="12">
              {{ resumeInfo.vocationalSkills.labelFirst }}
            </el-col>
            <el-col v-if="resumeInfo.vocationalSkills.labelSecond" :span="12">
              {{ resumeInfo.vocationalSkills.labelSecond }}
            </el-col>
            <el-col v-if="resumeInfo.vocationalSkills.labelThird" :span="12">
              {{ resumeInfo.vocationalSkills.labelThird }}
            </el-col>
            <el-col v-if="resumeInfo.vocationalSkills.labelFourth" :span="12">
              {{ resumeInfo.vocationalSkills.labelFourth }}
            </el-col>
            <el-col v-if="resumeInfo.vocationalSkills.labelFifth" :span="12">
              {{ resumeInfo.vocationalSkills.labelFifth }}
            </el-col>
            <el-col v-if="resumeInfo.vocationalSkills.labelSixth" :span="12">
              {{ resumeInfo.vocationalSkills.labelSixth }}
            </el-col>
            <el-col v-if="resumeInfo.vocationalSkills.labelSeventh" :span="12">
              {{ resumeInfo.vocationalSkills.labelSeventh }}
            </el-col>
            <el-col v-if="resumeInfo.vocationalSkills.labelEighth" :span="12">
              {{ resumeInfo.vocationalSkills.labelEighth }}
            </el-col>
            <el-col v-if="resumeInfo.vocationalSkills.labelNinth" :span="12">
              {{ resumeInfo.vocationalSkills.labelNinth }}
            </el-col>
            <el-col v-if="resumeInfo.vocationalSkills.labelTenth" :span="12">
              {{ resumeInfo.vocationalSkills.labelTenth }}
            </el-col>
          </el-row>

          <!-- 兴趣爱好 -->
          <el-row
            v-if="
              Object.values(resumeInfo.hobbies)
                .slice(1)
                .some((value) => value !== '')
            "
            class="leftTitle"
            style="margin-bottom: 10px"
          >
            <el-col :span="12">
              <h3>兴趣爱好</h3>
            </el-col>
            <el-col :span="24">
              <div
                style="
                  width: 50%;
                  background-color: gray;
                  height: 3px;
                  margin: 1px 0;
                  border-radius: 15px;
                "
              ></div>
            </el-col>
            <el-col v-if="resumeInfo.vocationalSkills.labelFirst" :span="12">
              {{ resumeInfo.vocationalSkills.labelFirst }}
            </el-col>
            <el-col v-if="resumeInfo.hobbies.labelSecond" :span="12">
              {{ resumeInfo.hobbies.labelSecond }}
            </el-col>
            <el-col v-if="resumeInfo.hobbies.labelThird" :span="12">
              {{ resumeInfo.hobbies.labelThird }}
            </el-col>
            <el-col v-if="resumeInfo.hobbies.labelFourth" :span="12">
              {{ resumeInfo.hobbies.labelFourth }}
            </el-col>
            <el-col v-if="resumeInfo.hobbies.labelFifth" :span="12">
              {{ resumeInfo.hobbies.labelFifth }}
            </el-col>
            <el-col v-if="resumeInfo.hobbies.labelSixth" :span="12">
              {{ resumeInfo.hobbies.labelSixth }}
            </el-col>
            <el-col v-if="resumeInfo.hobbies.labelSeventh" :span="12">
              {{ resumeInfo.hobbies.labelSeventh }}
            </el-col>
            <el-col v-if="resumeInfo.hobbies.labelEighth" :span="12">
              {{ resumeInfo.hobbies.labelEighth }}
            </el-col>
            <el-col v-if="resumeInfo.hobbies.labelNinth" :span="12">
              {{ resumeInfo.hobbies.labelNinth }}
            </el-col>
            <el-col v-if="resumeInfo.hobbies.labelTenth" :span="12">
              {{ resumeInfo.hobbies.labelTenth }}
            </el-col>
          </el-row>
        </el-col>
      </el-row>
    </el-col>

    <!-- 右边 -->
    <el-col :span="15" class="right">
      <!-- 教育经历 -->
      <el-row
        v-if="
          Object.values(resumeInfo.educationExperience)
            .slice(1)
            .some((value) => value !== '')
        "
      >
        <el-col class="rightTitle" :span="2">
          <el-icon color="red"><School /> </el-icon>
        </el-col>
        <el-col class="rightTitle" :span="22">
          <h3>教育背景</h3>
        </el-col>
        <el-col :span="24">
          <div
            style="
              width: 100%;
              background-color: gray;
              height: 1px;
              border-radius: 15px;
            "
          ></div>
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
      <!-- 在校经历 -->
      <el-row
        v-if="
          Object.values(resumeInfo.schoolExperience)
            .slice(1)
            .some((value) => value !== '')
        "
      >
        <el-col class="rightTitle" :span="2">
          <el-icon color="red"><Guide /> </el-icon>
        </el-col>
        <el-col class="rightTitle" :span="22">
          <h3>在校经历</h3>
        </el-col>
        <el-col :span="24">
          <div
            style="
              width: 100%;
              background-color: gray;
              height: 1px;
              border-radius: 15px;
            "
          ></div>
        </el-col>
        <el-col
          v-if="
            resumeInfo.schoolExperience.date1 ||
            resumeInfo.schoolExperience.date2
          "
          :span="24"
        >
          时间：
          {{ formatDateString(resumeInfo.schoolExperience.date1) }}-{{
            formatDateString(resumeInfo.schoolExperience.date2)
          }}
        </el-col>
        <el-col v-if="resumeInfo.schoolExperience.labelFirst" :span="24">
          经历名称：
          {{ resumeInfo.schoolExperience.labelFirst }}
        </el-col>
        <el-col
          v-if="resumeInfo.schoolExperience.experienceDescription"
          :span="24"
        >
          经历描述：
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
        <el-col class="rightTitle" :span="2">
          <el-icon color="red"><OfficeBuilding /> </el-icon>
        </el-col>
        <el-col class="rightTitle" :span="22">
          <h3>实习经历</h3>
        </el-col>
        <el-col :span="24">
          <div
            style="
              width: 100%;
              background-color: gray;
              height: 1px;
              border-radius: 15px;
            "
          ></div>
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
        <el-col class="rightTitle" :span="2">
          <el-icon color="red"><Monitor /> </el-icon>
        </el-col>
        <el-col class="rightTitle" :span="22">
          <h3>项目经历</h3>
        </el-col>
        <el-col :span="24">
          <div
            style="
              width: 100%;
              background-color: gray;
              height: 1px;
              border-radius: 15px;
            "
          ></div>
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
        <el-col class="rightTitle" :span="2">
          <el-icon color="red"><GoldMedal /> </el-icon>
        </el-col>
        <el-col class="rightTitle" :span="22">
          <h3>获得荣誉</h3>
        </el-col>
        <el-col :span="24">
          <div
            style="
              width: 100%;
              background-color: gray;
              height: 1px;
              border-radius: 15px;
            "
          ></div>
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
        <el-col class="rightTitle" :span="2">
          <el-icon color="red"><Tickets /> </el-icon>
        </el-col>
        <el-col class="rightTitle" :span="21">
          <h3>自我评价</h3>
        </el-col>
        <el-col :span="24">
          <div
            style="
              width: 100%;
              background-color: gray;
              height: 1px;
              border-radius: 15px;
            "
          ></div>
        </el-col>
        <el-col :span="24">{{ resumeInfo.selfAssessment }}</el-col>
      </el-row>
    </el-col>
  </el-row>
</template>

<script setup>
import { defineProps } from 'vue'
import {
  OfficeBuilding,
  School,
  Guide,
  Monitor,
  GoldMedal,
  Tickets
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

  .centre {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }

  .left {
    background-color: rgb(243, 243, 243);
    height: 100%;
    font-size: 5px;

    .left-message {
      padding: 10px 5px;
    }
    p {
      margin: 1px 0;
    }

    h3 {
      margin: 0px 0px 0px 0px;
      display: flex;
      justify-content: center;
    }

    .name {
      font-size: 12px;
      font-weight: 600;
      margin: 0 0 5px 0;
    }

    .decorate_bar {
      background-color: rgb(200, 70, 77);
      border-radius: 25px;
      height: 115vw;
      width: 8px;
    }

    .identification {
      margin: 0 0 10px 0;

      .avatar {
        margin-top: 10px;
        width: 50px;
        height: 70px;
      }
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
      margin: 0;
    }

    .rightTitle {
      font-size: 10px;
      color: black;
      margin: 7px 0 3px 0;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }
  }
}
</style>
