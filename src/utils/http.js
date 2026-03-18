// axios基础的封装
// axios 是专门用来发 HTTP 请求的库，
// 这个文件是在把 axios 改造成适合你们项目使用的“专属请求工具”。

// 导入 axios
// 创建一个 axios 实例
// 给这个实例加请求拦截器
// 给这个实例加响应拦截器
// 最后导出，供别的接口文件使用

import axios from 'axios'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/userStore'

// 创建请求对象 httpInstance
const httpInstance = axios.create({
  baseURL: 'http://pcapi-xiaotuxian-front-devtest.itheima.net',
  // 如果请求超过 5 秒还没返回，就判定超时并报错
  timeout: 5000
})

// 拦截器

// axios请求拦截器 在请求真正发出去之前，先统一经过这里处理一下。
httpInstance.interceptors.request.use(config => {
  // 从 Pinia 里拿到用户 token
  // 如果有 token，就自动加到请求头里
  // 这样需要登录态的接口就都能自动带上身份信息

  // 1. 从pinia获取token数据
  const userStore = useUserStore()
  // 2. 按照后端的要求拼接token数据
  const token = userStore.userInfo.token
  if (token) {
    // 这样需要登录态的接口就都能自动带上身份信息
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
}, e => Promise.reject(e))

// axios响应式拦截器 服务器返回结果后，先统一经过这里，再交给你的业务代码
httpInstance.interceptors.response.use(res => res.data, e => {
  // 统一错误提示
  ElMessage({
    type: 'warning',
    message: e.response.data.message
  })
  return Promise.reject(e)
})


export default httpInstance