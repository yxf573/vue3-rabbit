<!-- 轮播图 -->

<script setup>
import { getBannerAPI } from '@/apis/home'
import { onMounted, ref } from 'vue'

// 设置轮播图数据
const bannerList = ref([])
// 获取轮播图数据函数
const getBanner = async () => {
  // 默认为1 所以首页获取轮播图数据, 不需要传参数
  const res = await getBannerAPI()
  console.log(res)
  bannerList.value = res.result
}
// 组件挂载时获取轮播图数据
onMounted(() => getBanner())

</script>



<template>
  <div class="home-banner">
    <!-- 轮播图组件 -->
    <el-carousel height="500px">
      <!-- 轮播项 -->
      <el-carousel-item v-for="item in bannerList" :key="item.id">
        <!-- 传入图片 -->
        <img :src="item.imgUrl" alt="">
      </el-carousel-item>
    </el-carousel>
  </div>
</template>

<style scoped lang='scss'>
.home-banner {
  width: 1240px;
  height: 500px;
  // 绝对定位 - 位于分类的下面
  position: absolute;
  left: 0;
  top: 0;
  z-index: 98;

  img {
    width: 100%;
    height: 500px;
  }
}
</style>