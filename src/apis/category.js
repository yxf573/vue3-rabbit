// 商品类别相关接口 - 请求后端接口
// JavaScript 模块化
// Axios / HTTP 请求封装
// 接口函数封装
// ES6 语法

// 获取axios封装的后端接口请求
import request from '@/utils/http'

// 根据id获取参数分类数据
export function getCategoryAPI(id) {
  return request({
    url: '/category',
    // 这里是param传参,那么获取route也要使用param传参
    params: {
      id
    }
  })
}

/**
 * @description: 获取二级分类列表数据
 * @param {*} id 分类id 
 * @return {*}
 */

export const getCategoryFilterAPI = (id) => {
  return request({
    url: '/category/sub/filter',
    params: {
      id
    }
  })
}

/**
 * @description: 获取导航数据 二级分类列表数据
 * POST 请求携带的数据通常使用 data 字段来传递。
 * @data { 
     categoryId: 1005000 ,
     page: 1,
     pageSize: 20,
     sortField: 'publishTime' | 'orderNum' | 'evaluateNum'
   } 
 * @return {*}
 */
export const getSubCategoryAPI = (data) => {
  return request({
    url: '/category/goods/temporary',
    method: 'POST',
    data
  })
}