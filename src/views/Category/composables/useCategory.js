// 封装分类数据业务相关代码 - 获取分类数据

import { onMounted, ref } from 'vue'
import { getCategoryAPI } from '@/apis/category'
import { useRoute } from 'vue-router'
import { onBeforeRouteUpdate } from 'vue-router'

export function useCategory() {
  // 获取分类数据
  const categoryData = ref({})
  // 获取当前路由信息
  const route = useRoute()

  // route.params.id 就是当前路由参数里的 id
  // id = route.params.id设置一个默认参数
  const getCategory = async (id = route.params.id) => {
    // 获取数据的接口请求
    const res = await getCategoryAPI(id)
    // 得到数据后，存到 categoryData 里
    categoryData.value = res.result
  }
  // 组件一加载就获取分类数据
  onMounted(() => getCategory())

  // 重复调用这个组件,只是单独修改id时触发
  // 目标: 路由参数变化的时候 可以把分类数据接口重新发送
  onBeforeRouteUpdate((to) => {
    // to 目标路由对象
    // 存在问题：使用最新的路由参数请求最新的分类数据
    getCategory(to.params.id)
  })

  // 对象形式返回 categoryData，供组件使用
  return {
    categoryData
  }
}