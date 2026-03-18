
import httpInstance from "@/utils/http"

// 导航数据
export function getCategoryAPI() {
  return httpInstance({
    url: '/home/category/head'
  })
}