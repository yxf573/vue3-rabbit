// 封装购物车相关接口
import request from '@/utils/http'

// 加入购物车
// 在每次发请求前，从 Pinia 里取登录后的 token，然后自动加到请求头里
export const insertCartAPI = ({ skuId, count }) => {
  return request({
    url: '/member/cart',
    method: 'POST',
    data: {
      skuId,
      count
    }
  })
}

// 获取最新的购物车列表
export const findNewCartListAPI = () => {
  return request({
    url: '/member/cart'
  })
}

// 删除购物车 - 注意这里的ids是数组
export const delCartAPI = (ids) => {
  return request({
    url: '/member/cart',
    method: 'DELETE',
    data: {
      ids
    }
  })
}

// 合并购物车 - [skuId, count, selected] 选中状态也要传 因为合并之后本地购物车就没了 后端需要知道哪些是选中的
export const mergeCartAPI = (data) => {
  return request({
    url: '/member/cart/merge',
    method: 'POST',
    data
  })
}