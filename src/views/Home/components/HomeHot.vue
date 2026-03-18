<!-- 人气推荐 -->

<script setup>
// 导入复用组件
import HomePanel from './HomePanel.vue'
import { getHotAPI } from '@/apis/home'
import { onMounted, ref } from 'vue'

// 保存人气推荐的数据
const hotList = ref([])
// 获取人气推荐的数据的函数
const getHotList = async () => {
  const res = await getHotAPI()
  hotList.value = res.result
}
// 在挂在时就获取数据进行渲染
onMounted(() => getHotList())

</script>

<template>
  <!-- 给出主标题和副标题 -->
  <HomePanel title="人气推荐" sub-title="人气爆款 不容错过">
    <!-- 默认插槽的内容 -->
    <ul class="goods-list">
      <li v-for="item in hotList" :key="item.id">
        <RouterLink to="/">
          <img v-img-lazy="item.picture" alt="">
          <p class="name">{{ item.title }}</p>
          <p class="desc">{{ item.alt }}</p>
        </RouterLink>
      </li>
    </ul>
  </HomePanel>
</template>

<style scoped lang='scss'>
.goods-list {
  display: flex;
  justify-content: space-between;
  height: 426px;

  li {
    width: 306px;
    height: 406px;
    transition: all .5s;

    &:hover {
      transform: translate3d(0, -3px, 0);
      box-shadow: 0 3px 8px rgb(0 0 0 / 20%);
    }

    img {
      width: 306px;
      height: 306px;
    }

    p {
      font-size: 22px;
      padding-top: 12px;
      text-align: center;
    }

    .desc {
      color: #999;
      font-size: 18px;
    }
  }
}
</style>