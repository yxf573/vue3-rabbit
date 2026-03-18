// 定义懒加载插件

import { useIntersectionObserver } from '@vueuse/core'

export const lazyPlugin = {
  install(app) {
    // 懒加载指令逻辑 img-lazy -> v-img-lazy就执行
    app.directive('img-lazy', {
      // 指令周期函数 mounted 绑定元素到页面时执行
      mounted(el, binding) {
        // el: 指令绑定的那个元素 img
        // binding: binding.value  指令等于号后面绑定的表达式的值  图片url
        // console.log(el, binding.value)
        // useIntersectionObserver 监听元素是否进入视口区域
        const { stop } = useIntersectionObserver(
          // target: 监听的目标元素 el
          el,
          ([{ isIntersecting }]) => {
            // console.log(isIntersecting)
            // isIntersecting 为 true 进入视口区域
            if (isIntersecting) {
              // 进入视口区域
              el.src = binding.value
              stop()
            }
          },
        )
      }
    })
  }
}