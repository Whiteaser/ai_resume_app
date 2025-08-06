/**
 * 服务器SDK
 * 依赖文件：ServerAPI.js
 * 版本：v1.0
 * 使用方法：import ServerSDK from '...path/ServerSDK';
 */
import ServerAPI from './ServerAPI.js'

class _ServerSDK {
  constructor() {
    // localStorage.setItem('vipUser', 'false')
    console.log('ServerSDK初始化成功')
  }

  /**
   * 获取人机验证图片base64数据
   * @returns {Promise<Number>} 返回图片base64数据，请求不成功则抛出异常
   */
  async GetRotationVerification() {
    let res = await ServerAPI.async_getRequest('GetRotationVerification')
    if (res && res.code === 200) {
      // 自动存入RVSession到localStorage中
      let session = res.session
      localStorage.setItem('RVSession', session)
      return res.data
    } else {
      throw new Error('请求失败，疑似网络错误')
    }
  }

  /**
   * 检查人机验证结果
   * @param angle 人机验证图片旋转角度
   * @returns {Promise<Number>} 返回验证结果，1为通过，-1为验证次数过多 过期或不存在，-2为角度差值过大，请求不成功则抛出异常
   */
  async CheckRotationVerification(angle) {
    // session由SDK自动管理，不需要传入
    let session = localStorage.getItem('RVSession')
    if (session == undefined) {
      throw new Error('RVSession不存在')
    }
    let res = await ServerAPI.async_postRequest('CheckRotationVerification', {
      session: session,
      angle: angle
    })
    if (res && res.code === 200) {
      return 1 // 验证通过
    } else if (res && res.endpoint) {
      // 验证失败，返回错误码
      return res.endpoint
    } else {
      throw new Error('请求失败，疑似网络错误')
    }
  }

  /**
   * 发送短信验证码
   * @param phone 手机号
   * @returns {Promise<Number>} 返回发送结果，1为发送成功，-1为未知错误，-2为冷却中，请求不成功则抛出异常
   */
  async SendSMSCode(phone) {
    let res = await ServerAPI.async_postRequest('SendSMSCode', {
      phone: phone,
      session: localStorage.getItem('RVSession')
    })
    if (res && res.code === 200) {
      return 1
    } else if (res && res.endpoint) {
      return res.endpoint
    } else {
      throw new Error('请求失败，疑似网络错误')
    }
  }

  /**
   * 登录
   * @param {*} phone 手机号
   * @param {*} SMSCode 短信验证码
   * @returns {Promise<Number>} 返回登录结果，1为登录成功，-1为短信验证码过期或不存在，-2为短信验证码错误，-3服务器错误，请求不成功则抛出异常
   */
  async Login(phone, SMSCode) {
    let res = await ServerAPI.async_postRequest('Login', {
      phone: phone,
      SMSCode: SMSCode,
      session: localStorage.getItem('RVSession')
    })
    if (res && res.code === 200) {
      localStorage.removeItem('RVSession') // 登录成功后清除RVSession
      localStorage.setItem('jwt-token', res.data) // 登录成功后存入JWTToken
      localStorage.setItem('vipUser', res.isVIP)
      return 1
    } else if (res && res.endpoint) {
      return res.endpoint
    } else {
      throw new Error('请求失败，疑似网络错误')
    }
  }

  /**
   * 检查JWT Token是否有效
   * @returns {Promise<Number>} 返回验证结果，1为通过，-1为验证失败，请求不成功则抛出异常
   */
  async CheckJWTToken() {
    let token = localStorage.getItem('jwt-token')
    if (token == undefined) {
      throw new Error('JWTToken不存在')
    }
    let res = await ServerAPI.async_getRequest('CheckJWT') // 无需手动传递Token，由ServerAPI自动管理
    if (res && res.code === 200) {
      return 1
    } else if (res) {
      return -1
    } else {
      throw new Error('请求失败，疑似网络错误')
    }
  }

  /**
   * 保存用户简历到服务器
   * @param {*} profile 用户简历表单信息
   * @returns {Promise<Number>} 返回保存结果，1为保存成功，-1为未知错误，请求不成功则抛出异常
   */
  async SetUserResume(profile) {
    let token = localStorage.getItem('jwt-token')
    if (token == undefined) {
      throw new Error('JWTToken不存在')
    }
    let res = await ServerAPI.async_postRequest('SetUserResume', {
      profile: JSON.stringify(profile)
    })
    if (res && res.code === 200) {
      return 1
    } else if (res) {
      return -1
    } else {
      throw new Error('请求失败，疑似网络错误')
    }
  }

  /**
   * 获取用户保存的简历
   * @returns {Promise<Object>} 以对象格式返回状态及简历信息，属性code:1为获取成功，code:-1为未知错误，成功时具有data属性，请求不成功则抛出异常
   */
  async GetUserResume() {
    let token = localStorage.getItem('jwt-token')
    if (token == undefined) {
      throw new Error('JWTToken不存在')
    }
    let res = await ServerAPI.async_getRequest('GetUserResume')
    if (res && res.code === 200) {
      return { code: 1, data: JSON.parse(res.data) }
    } else if (res) {
      return { code: -1 }
    } else {
      throw new Error('请求失败，疑似网络错误')
    }
  }

  /**
   * 订阅VIP服务
   * @returns {Promise<Number>} 返回订阅结果，1为订阅成功，-1为未知错误，请求不成功则抛出异常
   */
  async SubscribeVIP() {
    let token = localStorage.getItem('jwt-token')
    if (token === undefined) {
      throw new Error('JWTToken不存在')
    }

    let res = await ServerAPI.async_postRequest(
      'SubscribeVIP',
      {},
      {
        headers: {
          jwt: token
        }
      }
    )

    if (res && res.code === 200) {
      localStorage.setItem('vipUser', '1')
      return 1
    } else if (res) {
      return -1
    } else {
      throw new Error('请求失败，疑似网络错误')
    }
  }

  /**
   * 用户是否登录
   * @returns {Boolean} 登录返回true，未登录返回false
   */
  IsLogin() {
    return localStorage.getItem('jwt-token') != undefined
  }

  IsVip() {
    return localStorage.getItem('vipUser') === '1'
  }

  getUserInfo() {
    if (!this.IsLogin()) {
      return
    }
    try {
      let userInfo = localStorage.getItem('jwt-token')
      userInfo = userInfo.split('.')[1]
      userInfo = window.atob(userInfo)
      userInfo = JSON.parse(userInfo)
      return userInfo
    } catch (error) {
      return {}
    }
  }

  /**
   * 登出
   * @returns 无返回值
   */
  logout() {
    localStorage.removeItem('jwt-token')
    localStorage.removeItem('vipUser')
  }
}

let ServerSDK = new _ServerSDK()
export default ServerSDK
