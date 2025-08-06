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

<template>
  <div class="content">
    <!-- 头部名称 -->
    <el-row class="title centre">
      <h3>个人简历|RESUME</h3>
    </el-row>

    <el-row class="centerContent">
      <!-- 基础信息 -->
      <el-col class="basicInfo" :span="24">
        <div class="partTitle">
          <h3 class="title centre">基本信息</h3>
          <div class="line centre"></div>
        </div>
        <el-row>
          <el-col :span="22">
            <el-row class="detailContainer">
              <el-col :span="11" class="detail">
                <el-row>
                  <el-col :span="24" v-if="resumeInfo.name">
                    <span class="info-label">姓名</span>
                    <span class="info-value">：{{ resumeInfo.name }}</span>
                  </el-col>
                  <el-col :span="24" v-if="resumeInfo.nation">
                    <span class="info-label">民族</span>
                    <span class="info-value">：{{ resumeInfo.nation }}</span>
                  </el-col>
                  <el-col :span="24" v-if="resumeInfo.phone">
                    <span class="info-label">电话</span>
                    <span class="info-value">：{{ resumeInfo.phone }}</span>
                  </el-col>
                  <el-col :span="24" v-if="resumeInfo.nativePlace">
                    <span class="info-label">籍贯</span>
                    <span class="info-value"
                      >：{{ resumeInfo.nativePlace }}</span
                    >
                  </el-col>
                </el-row>
              </el-col>
              <el-col :span="13" class="detail">
                <el-row>
                  <el-col :span="24" v-if="resumeInfo.age">
                    <span class="info-label">年龄</span>：
                    <span class="info-value">{{ resumeInfo.age }}</span>
                  </el-col>
                  <el-col :span="24" v-if="resumeInfo.politicalStatus">
                    <span class="info-label">政治面貌</span>：
                    <span class="info-value">{{
                      resumeInfo.politicalStatus
                    }}</span>
                  </el-col>
                  <el-col :span="24" v-if="resumeInfo.email">
                    <span class="info-label">邮箱</span>：
                    <span class="info-value">{{ resumeInfo.email }}</span>
                  </el-col>
                  <el-col :span="24" v-if="resumeInfo.livePlace">
                    <span class="info-label">现居地址</span>：
                    <span class="info-value">{{ resumeInfo.livePlace }}</span>
                  </el-col>
                </el-row>
              </el-col>
            </el-row>
          </el-col>
          <el-col
            v-if="resumeInfo.identification"
            :span="1"
            class="identification centre"
          >
            <img class="avatar" :src="resumeInfo.identification" alt="" />
          </el-col>
        </el-row>
      </el-col>

      <!-- 教育背景 -->
      <el-col
        class="educationExperience"
        :span="24"
        v-if="
          Object.values(resumeInfo.educationExperience)
            .slice(1)
            .some((value) => value !== '')
        "
      >
        <div class="partTitle">
          <h3 class="title centre">教育背景</h3>
          <div class="line centre"></div>
        </div>
        <el-row class="detail">
          <el-col
            :span="8"
            v-if="
              resumeInfo.educationExperience.date1 ||
              resumeInfo.educationExperience.date2
            "
          >
            <h3>
              {{ formatDateString(resumeInfo.educationExperience.date1) }}-{{
                formatDateString(resumeInfo.educationExperience.date2)
              }}
            </h3>
          </el-col>
          <el-col :span="8" v-if="resumeInfo.educationExperience.labelFirst">
            <h3>{{ resumeInfo.educationExperience.labelFirst }}</h3>
          </el-col>
          <el-col
            :span="8"
            v-if="
              resumeInfo.educationExperience.chooseSelect ||
              resumeInfo.educationExperience.labelSecond
            "
          >
            <h3>
              {{ resumeInfo.educationExperience.labelSecond }}（{{
                resumeInfo.educationExperience.chooseSelect
              }}）
            </h3>
          </el-col>
          <el-col
            :span="24"
            v-if="resumeInfo.educationExperience.experienceDescription"
            >经历描述：
            {{ resumeInfo.educationExperience.experienceDescription }}</el-col
          >
        </el-row>
      </el-col>

      <!-- 工作经历 -->
      <el-col
        class="internshipExperience"
        :span="24"
        v-if="
          Object.values(resumeInfo.internshipExperience)
            .slice(1)
            .some((value) => value !== '')
        "
      >
        <div class="partTitle">
          <h3 class="title centre">工作经历</h3>
          <div class="line centre"></div>
        </div>
        <el-row class="detail">
          <el-col
            :span="8"
            v-if="
              resumeInfo.internshipExperience.date1 ||
              resumeInfo.internshipExperience.date2
            "
          >
            <h3>
              {{ formatDateString(resumeInfo.internshipExperience.date1) }}-{{
                formatDateString(resumeInfo.internshipExperience.date2)
              }}
            </h3>
          </el-col>
          <el-col :span="8" v-if="resumeInfo.internshipExperience.labelFirst">
            <h3>{{ resumeInfo.internshipExperience.labelFirst }}</h3>
          </el-col>
          <el-col :span="8" v-if="resumeInfo.internshipExperience.labelFirst">
            <h3>{{ resumeInfo.internshipExperience.labelSecond }}</h3>
          </el-col>
          <el-col
            :span="24"
            v-if="resumeInfo.internshipExperience.experienceDescription"
          >
            {{ resumeInfo.internshipExperience.experienceDescription }}
          </el-col>
        </el-row>
      </el-col>

      <!-- 职业技能 -->
      <el-col
        class="vocationalSkills"
        :span="24"
        v-if="
          Object.values(resumeInfo.vocationalSkills)
            .slice(1)
            .some((value) => value !== '')
        "
      >
        <div class="partTitle">
          <h3 class="title centre">职业技能</h3>
          <div class="line centre"></div>
        </div>

        <el-row class="detail">
          <el-col v-if="resumeInfo.vocationalSkills.labelFirst" :span="12">
            <li>{{ resumeInfo.vocationalSkills.labelFirst }}</li>
          </el-col>
          <el-col v-if="resumeInfo.vocationalSkills.labelSecond" :span="12">
            <li>{{ resumeInfo.vocationalSkills.labelSecond }}</li>
          </el-col>
          <el-col v-if="resumeInfo.vocationalSkills.labelThird" :span="12">
            <li>{{ resumeInfo.vocationalSkills.labelThird }}</li>
          </el-col>
          <el-col v-if="resumeInfo.vocationalSkills.labelFourth" :span="12">
            <li>{{ resumeInfo.vocationalSkills.labelFourth }}</li>
          </el-col>
          <el-col v-if="resumeInfo.vocationalSkills.labelFifth" :span="12">
            <li>{{ resumeInfo.vocationalSkills.labelFifth }}</li>
          </el-col>
          <el-col v-if="resumeInfo.vocationalSkills.labelSixth" :span="12">
            <li>{{ resumeInfo.vocationalSkills.labelSixth }}</li>
          </el-col>
          <el-col v-if="resumeInfo.vocationalSkills.labelSeventh" :span="12">
            <li>{{ resumeInfo.vocationalSkills.labelSeventh }}</li>
          </el-col>
          <el-col v-if="resumeInfo.vocationalSkills.labelEighth" :span="12">
            <li>{{ resumeInfo.vocationalSkills.labelEighth }}</li>
          </el-col>
          <el-col v-if="resumeInfo.vocationalSkills.labelNinth" :span="12">
            <li>{{ resumeInfo.vocationalSkills.labelNinth }}</li>
          </el-col>
          <el-col v-if="resumeInfo.vocationalSkills.labelTenth" :span="12">
            <li>{{ resumeInfo.vocationalSkills.labelTenth }}</li>
          </el-col>
        </el-row>
      </el-col>

      <!-- 自我评价 -->
      <el-col
        class="selfAssessment"
        :span="24"
        v-if="resumeInfo.selfAssessment"
      >
        <div class="partTitle">
          <h3 class="title centre">自我介绍</h3>
          <div class="line centre"></div>
        </div>
        <el-row class="detail">{{ resumeInfo.selfAssessment }}</el-row>
      </el-col>
    </el-row>
  </div>
</template>

<style scoped>
.el-row,
.el-col {
  margin: 0;
  padding: 0;
}

.content {
  height: calc(320px * 1.414);
  overflow: hidden;

  .title {
    width: 50%;
    height: 30px;
    line-height: 30px;
    background-color: rgb(114, 185, 255);
    border-top-right-radius: 20px;
    border-bottom-right-radius: 20px;
    color: #fff;

    h3 {
      font-size: 12px;
      margin: 0;
      padding: 0;
    }
  }

  .centre {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }

  .centerContent {
    padding: 10px 20px;
    /* height: calc(250px * 1.414); */
    overflow: hidden;
    font-size: 7px;

    .basicInfo {
      /* height: 20px; */
      width: 100%;
      margin: 0px 0px 5px 0;

      .detailContainer {
        padding: 5px 20px;
      }

      .detail {
        line-height: 10px;
        width: 100%;

        .info-label {
          display: inline-block;
          width: 4em;
          /* 四个字符的宽度 */
          text-align: justify;
          text-align-last: justify;
          font-weight: 600;
        }

        .info-value {
          display: inline-block;
          text-align: justify;
          text-align-last: justify;
        }
      }

      .identification {
        margin: 0 0 0 0;
        padding: 0;

        .avatar {
          width: 40px;
          height: 56px;
        }
      }
    }

    .educationExperience {
      margin: 0px 0px 5px 0;
      width: 100%;
      font-size: 6px;

      h3 {
        margin: 0px 0px 2px 0px;
        font-size: 6px;
      }

      .detail {
        padding: 5px 20px;
        line-height: 10px;
        width: 100%;
      }
    }

    .internshipExperience {
      margin: 0px 0px 5px 0;
      width: 100%;
      font-size: 6px;

      h3 {
        margin: 0px 0px 2px 0px;
        font-size: 6px;
      }

      .detail {
        padding: 5px 20px;
        line-height: 10px;
        width: 100%;
      }
    }

    .selfAssessment {
      margin: 0px 0px 5px 0;
      width: 100%;
      font-size: 6px;

      h3 {
        margin: 0px 0px 2px 0px;
        font-size: 6px;
      }

      .detail {
        padding: 5px 20px;
        line-height: 10px;
        width: 100%;
      }
    }
    .vocationalSkills {
      /* height: 20px; */
      width: 100%;
      font-size: 6px;

      h3 {
        margin: 0px 0px 2px 0px;
        font-size: 6px;
      }

      .detail {
        padding: 5px 20px;
        line-height: 10px;
        width: 100%;
      }
    }

    .partTitle {
      margin: 0;
      padding: 0;
      position: relative;
      widows: 100%;
      overflow: hidden;

      h3 {
        margin: 0px 0px 0px 0px;
        font-size: 6px;
      }

      .title {
        margin: 0;
        width: 30px;
        height: 10px;
        padding: 2px 10px;
        border-radius: 20px;
        color: #fff;
        background-color: rgb(114, 185, 255);
        position: relative;
      }

      .line {
        position: absolute;
        top: 50%;
        left: calc(15%);
        width: 100%;
        height: 1px;
        background-color: rgb(114, 185, 255);
      }
    }
  }
}
</style>
