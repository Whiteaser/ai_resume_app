<template>
  <el-row class="container">
    <el-col class="right">
      <el-row style="color: rgb(88, 115, 126); margin-bottom: 5px">
        <el-col :span="7">
          <div style="font-size: 20px; font-weight: bold">个人简历</div>
        </el-col>
        <el-col class="centre" :span="1"
          ><div class="decorate_bar"></div
        ></el-col>
        <el-col :span="7">
          <div
            style="
              font-size: 15px;
              font-weight: bold;
              position: relative;
              top: 2vw;
            "
          >
            Resume
          </div>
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
              <el-col :span="4">
                <div>
                  <h3>基本信息</h3>
                </div>
              </el-col>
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
                <el-col v-if="resumeInfo.name" :span="12">
                  <p>姓名：{{ resumeInfo.name }}</p>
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
            style="margin-bottom: 10px"
          >
            <el-col class="rightTitle" :span="3">
              <h3>教育背景</h3>
            </el-col>
            <el-col class="rightTitle" :span="1">
              <div class="decorate">1</div>
            </el-col>
            <el-col
              class="rightTitle"
              :span="1"
              style="position: relative; left: -6px"
            >
              <div class="decorate">1</div>
            </el-col>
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
            <el-col
              v-if="
                resumeInfo.educationExperience.date1 ||
                resumeInfo.educationExperience.date2
              "
              :span="8"
            >
              时间：
              {{ formatDateString(resumeInfo.educationExperience.date1) }}-{{
                formatDateString(resumeInfo.educationExperience.date2)
              }}
            </el-col>
            <el-col
              v-if="resumeInfo.educationExperience.chooseSelect"
              :span="6"
            >
              学历：
              {{ resumeInfo.educationExperience.chooseSelect }}
            </el-col>
            <el-col v-if="resumeInfo.educationExperience.labelFirst" :span="10">
              学校名称：
              {{ resumeInfo.educationExperience.labelFirst }}
            </el-col>
            <el-col
              v-if="resumeInfo.educationExperience.labelSecond"
              :span="24"
            >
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

          <!-- 职业技能 -->
          <el-row
            v-if="
              Object.values(resumeInfo.vocationalSkills)
                .slice(1)
                .some((value) => value !== '')
            "
            class="leftTitle"
            style="margin-bottom: 2px"
          >
            <el-col :span="3">
              <h3>职业技能</h3>
            </el-col>
            <el-col class="leftTitle" :span="1">
              <div class="decorate">1</div>
            </el-col>
            <el-col
              class="leftTitle"
              :span="1"
              style="position: relative; left: -6px"
            >
              <div class="decorate">1</div>
            </el-col>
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
        <el-col class="rightTitle" :span="3">
          <h3>实习经历</h3>
        </el-col>
        <el-col class="rightTitle" :span="1">
          <div class="decorate">1</div>
        </el-col>
        <el-col
          class="rightTitle"
          :span="1"
          style="position: relative; left: -6px"
        >
          <div class="decorate">1</div>
        </el-col>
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
        <el-col
          v-if="
            resumeInfo.internshipExperience.date1 ||
            resumeInfo.internshipExperience.date2
          "
          :span="7"
        >
          时间：
          {{ formatDateString(resumeInfo.internshipExperience.date1) }}-{{
            formatDateString(resumeInfo.internshipExperience.date2)
          }}
        </el-col>
        <el-col v-if="resumeInfo.internshipExperience.labelFirst" :span="9">
          公司名称：
          {{ resumeInfo.internshipExperience.labelFirst }}
        </el-col>
        <el-col v-if="resumeInfo.internshipExperience.labelFirst" :span="8">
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

        <el-col
          v-if="
            resumeInfo.projectExperience.date1 ||
            resumeInfo.projectExperience.date2
          "
          :span="12"
        >
          时间：
          {{ formatDateString(resumeInfo.projectExperience.date1) }}-{{
            formatDateString(resumeInfo.projectExperience.date2)
          }}
        </el-col>
        <el-col v-if="resumeInfo.projectExperience.labelFirst" :span="12">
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
        <el-col class="rightTitle" :span="3">
          <h3>获得荣誉</h3>
        </el-col>
        <el-col class="rightTitle" :span="1">
          <div class="decorate">1</div>
        </el-col>
        <el-col
          class="rightTitle"
          :span="1"
          style="position: relative; left: -6px"
        >
          <div class="decorate">1</div>
        </el-col>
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
        <el-col class="rightTitle" :span="3">
          <h3>自我评价</h3>
        </el-col>
        <el-col class="rightTitle" :span="1">
          <div class="decorate">1</div>
        </el-col>
        <el-col
          class="rightTitle"
          :span="1"
          style="position: relative; left: -6px"
        >
          <div class="decorate">1</div>
        </el-col>
        <el-col :span="24">
          <div
            style="
              width: 100%;
              background-color: gray;
              height: 2px;
              margin: 2px 0;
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

    h3 {
      position: relative;
      left: 2px;
      font-size: 8px;
      font-weight: 600;
      margin: 0;
      background-color: rgb(88, 115, 126);
      transform: skew(-20deg);
      color: white;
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
      /* font-size: 10px; */
      color: black;
      margin: 7px 0 3px 0;
      flex-direction: column;
      align-items: center;
      justify-content: center;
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
}
</style>
