import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUserLoginInfoStore = defineStore(
  'userLoginInfo',
  () => {
    const token = ref('')
    const username = ref('') // 添加用户名状态
    const phone = ref('') // 添加电话状态
    const rememberMe = ref(false) // 添加“记住我”状态

    const setToken = (newToken) => {
      token.value = newToken
    }
    const removeToken = () => {
      token.value = ''
    }

    const setUsername = (newUsername) => {
      username.value = newUsername
    }
    const setRememberMe = (value) => {
      rememberMe.value = value
    }
    const setPhone = (newPhone) => {
      phone.value = newPhone
    }

    const clearUserInfo = () => {
      username.value = ''
      phone.value = ''
      token.value = ''
      rememberMe.value = false
    }

    const user = ref({})
    const getUser = async () => {}
    const setUser = (obj) => {
      user.value = obj
    }

    return {
      token,
      setToken,
      removeToken,
      user,
      setUser,
      setPhone,
      getUser,
      username,
      rememberMe,
      setUsername,
      setRememberMe,
      clearUserInfo
    }
  },
  {
    persist: true
  }
)
