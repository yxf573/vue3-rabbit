import request from '@/utils/http'

// 根据订单id获取订单信息
export const getOrderAPI = (id) => {
  return request({
    url: `/member/order/${id}`
  })
}