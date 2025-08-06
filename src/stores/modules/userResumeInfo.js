import { defineStore } from 'pinia'
import { ref } from 'vue'
import ServerSDK from '@/utils/ServerSDK'

export const useUserResumeInfoStore = defineStore(
  'userResumeInfo',
  () => {
    // 默认数据
    const userResumeInfo = ref({
      // 姓名
      name: '',
      // 性别
      gender: '',
      // 年龄
      age: null,
      // 联系方式
      phone: '',
      // 邮箱
      email: '',
      // 民族
      nation: '',
      // 籍贯
      nativePlace: '',
      // 现居地
      livePlace: '',
      // 政治面貌
      politicalStatus: '',
      // 意愿城市
      willingCity: '',
      // 意愿工作
      willingJob: '',
      // 意愿薪资
      willingSalary: '',
      // 自我评价
      selfAssessment: '',
      // 证件照
      identification: '',
      //教育经历
      educationExperience: {
        type: '1',
        date1: '',
        date2: '',
        chooseSelect: '',
        labelFirst: '',
        labelSecond: '',
        experienceDescription: ''
      },
      //在校经历
      schoolExperience: {
        type: '1',
        date1: '',
        date2: '',
        chooseSelect: '',
        labelFirst: '',
        labelSecond: '',
        experienceDescription: ''
      },
      //实习经历
      internshipExperience: {
        type: '1',
        date1: '',
        date2: '',
        chooseSelect: '',
        labelFirst: '',
        labelSecond: '',
        experienceDescription: ''
      },
      //项目经历
      projectExperience: {
        type: '1',
        date1: '',
        date2: '',
        chooseSelect: '',
        labelFirst: '',
        labelSecond: '',
        experienceDescription: ''
      },
      //职业技能
      vocationalSkills: {
        type: '0',
        labelFirst: '',
        labelSecond: '',
        labelThird: '',
        labelFourth: '',
        labelFifth: '',
        labelSixth: '',
        labelSeventh: '',
        labelEighth: '',
        labelNinth: '',
        labelTenth: ''
      },
      //获奖证书
      certificates: {
        type: '0',
        labelFirst: '',
        labelSecond: '',
        labelThird: '',
        labelFourth: '',
        labelFifth: '',
        labelSixth: '',
        labelSeventh: '',
        labelEighth: '',
        labelNinth: '',
        labelTenth: ''
      },
      //兴趣爱好
      hobbies: {
        type: '0',
        labelFirst: '',
        labelSecond: '',
        labelThird: '',
        labelFourth: '',
        labelFifth: '',
        labelSixth: '',
        labelSeventh: '',
        labelEighth: '',
        labelNinth: '',
        labelTenth: ''
      },
      // 自定义
      customize: {
        type: '2'
      }
    })

    //请求数据
    const getUserResumeInfo = async () => {
      const update = await ServerSDK.GetUserResume()
      userResumeInfo.value = update.data.profile
      console.log(userResumeInfo.value)
    }

    // 更新
    const updateUserResumeInfo = (updateInfo) => {
      Object.keys(updateInfo).forEach((key) => {
        // 使用 Object.hasOwnProperty.call 来安全地检查属性
        if (Object.hasOwnProperty.call(userResumeInfo.value, key)) {
          userResumeInfo.value[key] = updateInfo[key]
        }
      })
    }

    // 全部重置
    const clearUserResumeInfo = () => {
      userResumeInfo.value = {
        name: '',
        gender: '',
        age: null,
        phone: '',
        email: '',
        nation: '',
        nativePlace: '',
        livePlace: '',
        politicalStatus: '',
        willingCity: '',
        willingJob: '',
        willingSalary: '',
        selfAssessment: '',
        identification: '',

        educationExperience: {
          //教育经历
          type: '1',
          date1: '',
          date2: '',
          chooseSelect: '',
          labelFirst: '',
          labelSecond: '',
          experienceDescription: ''
        },
        schoolExperience: {
          //在校经历
          type: '1',
          date1: '',
          date2: '',
          chooseSelect: '',
          labelFirst: '',
          labelSecond: '',
          experienceDescription: ''
        },
        internshipExperience: {
          //实习经历
          type: '1',
          date1: '',
          date2: '',
          chooseSelect: '',
          labelFirst: '',
          labelSecond: '',
          experienceDescription: ''
        },
        projectExperience: {
          //项目经历
          type: '1',
          date1: '',
          date2: '',
          chooseSelect: '',
          labelFirst: '',
          labelSecond: '',
          experienceDescription: ''
        },
        vocationalSkills: {
          //职业技能
          type: '0',
          labelFirst: '',
          labelSecond: '',
          labelThird: '',
          labelFourth: '',
          labelFifth: '',
          labelSixth: '',
          labelSeventh: '',
          labelEighth: '',
          labelNinth: '',
          labelTenth: ''
        },
        certificates: {
          //获奖证书
          type: '0',
          labelFirst: '',
          labelSecond: '',
          labelThird: '',
          labelFourth: '',
          labelFifth: '',
          labelSixth: '',
          labelSeventh: '',
          labelEighth: '',
          labelNinth: '',
          labelTenth: ''
        },
        hobbies: {
          //兴趣爱好
          type: '0',
          labelFirst: '',
          labelSecond: '',
          labelThird: '',
          labelFourth: '',
          labelFifth: '',
          labelSixth: '',
          labelSeventh: '',
          labelEighth: '',
          labelNinth: '',
          labelTenth: ''
        },
        // 自定义
        customize: {
          type: '2'
        }
      }
    }

    // 重置基本信息
    const clearUserResumeBasicInfo = () => {
      ;(userResumeInfo.value.name = ''),
        (userResumeInfo.value.gender = ''),
        (userResumeInfo.value.age = null),
        (userResumeInfo.value.phone = ''),
        (userResumeInfo.value.email = ''),
        (userResumeInfo.value.nation = ''),
        (userResumeInfo.value.nativePlace = ''),
        (userResumeInfo.value.livePlace = ''),
        (userResumeInfo.value.politicalStatus = '')
    }

    // 重置求职意愿
    const clearUserResumeHuntWill = () => {
      ;(userResumeInfo.value.willingCity = ''),
        (userResumeInfo.value.willingJob = ''),
        (userResumeInfo.value.willingSalary = '')
    }

    // 重置自我评价
    const clearUserResumeSelfAssessment = () => {
      userResumeInfo.value.selfAssessment = ''
    }

    return {
      userResumeInfo,
      getUserResumeInfo,
      updateUserResumeInfo,
      clearUserResumeInfo,
      clearUserResumeBasicInfo,
      clearUserResumeHuntWill,
      clearUserResumeSelfAssessment
    }
  },
  {
    persist: true
  }
)
