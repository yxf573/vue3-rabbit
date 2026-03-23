// 封装所有和用户相关的接口函数
import request from '@/utils/http'

// 登录接口函数
export const loginAPI = ({ account, password }) => {
  return request({
    url: '/login',
    method: 'POST',
    data: {
      account,
      password
    }
  })
}


// 猜你喜欢商品获取接口
export const getLikeListAPI = ({ limit = 4 }) => {
  return request({
    url: '/goods/relevant',
    params: {
      limit
    }
  })
}