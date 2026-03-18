<!-- 吸顶导航 -->

<script setup>
import LayoutHeaderUl from './LayoutHeaderUl.vue'
// vueUse - 获取滚动距离
import { useScroll } from '@vueuse/core'
// 获取滚动距离 - 监听window对象的滚动距离
const { y } = useScroll(window)
</script>

<template>
  <!-- show 显示吸顶导航组件 - 加上条件 动态绑定class -->
  <div class="app-header-sticky" :class="{ show: y > 78 }">
    <div class="container">
      <RouterLink class="logo" to="/" />
      <!-- 导航区域 -->
      <LayoutHeaderUl />
      <div class="right">
        <RouterLink to="/">品牌</RouterLink>
        <RouterLink to="/">专题</RouterLink>
      </div>
    </div>
  </div>
</template>

<!-- Vue 组件中的 SCSS 样式 -->
<style scoped lang='scss'>
// 类名 app-header-sticky 是吸顶导航组件的根元素
.app-header-sticky {
  width: 100%;
  height: 80px;
  // 要脱离文档流,置顶显示 固定定位，脱离文档流，位置相对浏览器窗口
  position: fixed;
  // 固定在左上角
  left: 0;
  top: 0;
  // 层级很高，避免被别的元素盖住
  z-index: 999;
  // 背景色和底部边框 - 导航分隔线
  background-color: #fff;
  border-bottom: 1px solid #e4e4e4;

  // 此处为关键样式!!! - 默认状态 吸顶导航隐藏
  // 状态一：往上平移自身高度 + 完全透明
  transform: translateY(-100%);
  opacity: 0;

  // 状态二：移除平移 + 完全不透明
  // 这是 SCSS 写法，& 代表当前选择器 .app-header-sticky
  // .app-header-sticky.show 同一个元素同时有这两个类名时生效
  &.show {
    // 过渡动画 - 平滑过渡到显示状态
    transition: all 0.3s linear;
    // 取消平移 + 完全不透明
    transform: none;
    opacity: 1;
  }

  // 导航内部布局
  
  // 内部容器
  .container {
    // 弹性布局
    display: flex;
    // 子元素居中对齐
    align-items: center;
  }

  .logo {
    width: 200px;
    height: 80px;
    background: url("@/assets/images/logo.png") no-repeat right 2px;
    background-size: 160px auto;
  }

  .right {
    width: 220px;
    display: flex;
    text-align: center;
    padding-left: 40px;
    // $xtxColor 是 SCSS 变量，一般在全局样式里定义过
    // $xtxColor: #17e5b8;
    border-left: 2px solid $xtxColor;

    a {
      width: 38px;
      margin-right: 40px;
      font-size: 16px;
      line-height: 1;
 
      // .right a:hover SCSS 的嵌套写法
      &:hover {
        color: $xtxColor;
      }
    }
  }
}
</style>