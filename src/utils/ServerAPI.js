/* eslint-disable no-unused-vars */
/**
 * 服务端API 封装库
 * 依赖库：axios
 * 版本：v1.0
 */
import axios from 'axios'
// 请求配置
let iconfig = {
  url: 'http://whiteaser.top'
  // url: 'http://apis.tonesc.cn:8085'
  // url : 'http://127.0.0.1:8085'
}
class Server {
  constructor() {
    this.url = iconfig.url
  }

  getJWTToken() {
    return localStorage.getItem('jwt-token')
  }

  getRequest(endpoint, callback) {
    let config = {
      withCredentials: true
    }
    let token = this.getJWTToken()
    if (token)
      config.headers = {
        Authorization: 'Bearer ' + token
      }
    axios
      .get(this.url + '/' + endpoint, config)
      .then((res) => {
        if (token && res.data.code === 401 && res.data.endpoint === -40001) {
          console.log('Token无效，清除本地Token缓存')
          localStorage.removeItem('jwt-token')
        }
        callback(res.data)
      })
      .catch((error) => {
        console.error('getRequest error:', error)
        callback(undefined)
      })
  }
  async_getRequest(endpoint) {
    return new Promise((resolve, reject) => {
      this.getRequest(endpoint, (res) => {
        resolve(res)
      })
    })
  }

  postRequest(endpoint, props, callback) {
    let config = {
      withCredentials: true
    }
    let token = this.getJWTToken()
    if (token)
      config.headers = {
        Authorization: 'Bearer ' + token
      }
    axios
      .post(this.url + '/' + endpoint, props, config)
      .then((res) => {
        if (token && res.data.code === 401 && res.data.endpoint === -40001) {
          console.log('Token无效，清除本地Token缓存')
          localStorage.removeItem('jwt-token')
        }
        callback(res.data)
      })
      .catch((error) => {
        callback(undefined)
        console.error('postRequest error:', error)
      })
  }
  async_postRequest(endpoint, props) {
    return new Promise((resolve, reject) => {
      this.postRequest(endpoint, props, (res) => {
        resolve(res)
      })
    })
  }
}

const ServerAPI = new Server()
export default ServerAPI
