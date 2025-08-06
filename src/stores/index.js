import { createPinia } from 'pinia'
import persist from 'pinia-plugin-persistedstate'

const pinia = createPinia()
pinia.use(persist)

export default pinia

// 将user模块中所有全部导出
export * from './modules/userResumeInfo'
export * from './modules/userLoginInfo'
