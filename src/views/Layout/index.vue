<script setup>

import LayoutNav from './components/LayoutNav.vue'
import LayoutHeader from './components/LayoutHeader.vue'
import LayoutFooter from './components/LayoutFooter.vue'
import LayoutFixed from './components/LayoutFixed.vue'

// 触发获取导航列表的action
import { useCategoryStore } from '@/stores/categoryStore'
import { onMounted } from 'vue'
// 获取分类数据的store实例
const categoryStore = useCategoryStore()
// 在挂载的时候调用获取分类数据的action - 获取导航列表数据
onMounted(() => categoryStore.getCategory())

</script>

<template>
  <!-- 吸顶导航 -->
  <LayoutFixed />
  <!-- 普通导航栏 -->
  <LayoutNav />
  <!-- 主题部分 -->
  <LayoutHeader />
  
  <!-- 路由点击 出口 -->
  <RouterView />
   <!-- 添加key 破坏复用机制 强制销毁重建 组件所有请求都会重新发送 导致浪费 -->
  <!-- <RouterView :key="$route.fullPath"/> -->
   
  <LayoutFooter />
</template>