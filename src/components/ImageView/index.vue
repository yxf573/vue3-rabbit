<script setup>
import { computed, ref, watch } from 'vue'
import { useMouseInElement } from '@vueuse/core'

// 父组件把数据传下来
// 子组件用 props 接收
// 子组件根据 activeIndex 切换显示哪张图
// 鼠标移动时，计算遮罩层位置
// 用背景图偏移，制造“放大镜”效果

// 图片列表
// const imageList = [
//   "https://yanxuan-item.nosdn.127.net/d917c92e663c5ed0bb577c7ded73e4ec.png",
//   "https://yanxuan-item.nosdn.127.net/e801b9572f0b0c02a52952b01adab967.jpg",
//   "https://yanxuan-item.nosdn.127.net/b52c447ad472d51adbdde1a83f550ac2.jpg",
//   "https://yanxuan-item.nosdn.127.net/f93243224dc37674dfca5874fe089c60.jpg",
//   "https://yanxuan-item.nosdn.127.net/f881cfe7de9a576aaeea6ee0d1d24823.jpg"
// ]
// 一. 接受父组件传值
const props = defineProps({
  imageList: {
    type: Array,
    default: () => []
  }
})

// 二. 缩略图切换主图
// 1.小图切换大图显示
const activeIndex = ref(0)
// 修改当前显示的图片索引 - 缩略图切换主图
const enterhandler = (i) => {
  activeIndex.value = i
}
// 获取当前大图显示图片
const currentImage = computed(() => {
  return props.imageList[activeIndex.value] || ''
})
// 当图片数据更改,重置activeIndex
watch(
  () => props.imageList,
  () => {
    activeIndex.value = 0
  }
)

// 三. 放大镜实现 鼠标移动时，计算遮罩层位置
// 2. 获取鼠标相对位置
// 使用ref属性 获取目标盒子
const target = ref(null)
// useMouseInElement(target) 会返回鼠标相对于 .middle 这个盒子的坐标：
// elementX：鼠标在盒子里的横坐标
// elementY：鼠标在盒子里的纵坐标
// isOutside：鼠标是否在盒子外面
const { elementX, elementY, isOutside } = useMouseInElement(target)

// 3. 控制滑块跟随鼠标移动（监听elementX/Y变化，一旦变化 重新设置left/top）
// 鼠标坐标决定 - 也就是遮罩层在左侧大图里面的位置
const left = ref(0)
const top = ref(0)

// left/top决定 - 右侧方法图背景的偏移位置
const positionX = ref(0)
const positionY = ref(0)

// 监听鼠标移动坐标变化
watch([elementX, elementY, isOutside], () => {

  // 如果鼠标没有移入到盒子里面 直接不执行后面的逻辑
  if (isOutside.value) return

  // 有效范围内控制滑块距离
  // 显示遮罩层中心,由于遮罩层是200*200的,所以left/top要减去100
  // 横向
  if (elementX.value > 100 && elementX.value < 300) {
    left.value = elementX.value - 100
  }
  // 纵向
  if (elementY.value > 100 && elementY.value < 300) {
    top.value = elementY.value - 100
  }

  // 处理边界 不要让遮罩层显示出边框外
  // 太靠右
  if (elementX.value > 300) { 
    left.value = 200 
  }
  // 太靠左
  if (elementX.value < 100) { 
    left.value = 0 
  }
  // 太靠下
  if (elementY.value > 300) { top.value = 200 }
  // 太靠上
  if (elementY.value < 100) { top.value = 0 }

  // 控制大图的显示
  // 右边放大图区域大小是 400 x 400，但背景图大小是放大2倍的 800 x 800，
  // 所以背景图的偏移位置是left/top的2倍
  // 左侧遮罩层移动 1px; 右侧背景图要反方向移动 2px
  positionX.value = -left.value * 2
  positionY.value = -top.value * 2

})

</script>


<template>
  <div class="goods-image">

    <!-- 左侧大图-->
    <div class="middle" ref="target">
      <!-- 动态显示选中缩略图 currentImage -->
      <!-- <img :src="currentImage" alt="" /> -->
      <img v-if="currentImage" :src="currentImage" alt="">

      <!-- 蒙层小滑块 -->
      <div 
        class="layer" 
        v-show="!isOutside" 
        :style="{ left: `${left}px`, top: `${top}px` }"
      ></div>
    </div>

    <!-- 小图列表 -->
    <ul class="small">
      <!-- mouseenters鼠标事件 :class显示激活状态 -->
      <li 
        v-for="(img, i) in imageList" 
        :key="i" 
        @mouseenter="enterhandler(i)" 
        :class="{ active: i === activeIndex }"
      >
        <img :src="img" alt="" />
      </li>
    </ul>

    <!-- 放大镜大图 只有当前有图且鼠标在盒子内时显示 背景图更适合做“局部偏移显示” -->
    <div 
      v-show="currentImage && !isOutside" 
      class="large" 
      :style="[
        {
          // backgroundImage: `url(${imageList[0]})`,
          // 定位到当前激活的缩略图上
          backgroundImage: `url(${currentImage})`,
          backgroundPositionX: `${positionX}px`,
          backgroundPositionY: `${positionY}px`,
        },]"
    ></div>
  </div>
</template>

<style scoped lang="scss">
.goods-image {
  width: 480px;
  height: 400px;
  // 给内部绝对定位元素提供定位参考。
  position: relative;
  // 让内部几个区域横向排列 弹性布局
  display: flex;

  // 主图区域
  .middle {
    width: 400px;
    height: 400px;
    background: #f5f5f5;
    // 这样遮罩层 .layer 会更稳定地相对于 .middle 定位，
    // 而不是相对于更外层的 .goods-image
    position: relative;
  }

  .large {
    // 让放大图脱离文档流，悬浮在右边
    position: absolute;
    top: 0;
    left: 412px;
    width: 400px;
    height: 400px;
    z-index: 500;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
    // 防止背景图重复平铺
    background-repeat: no-repeat;
    // 背景图:盒子的大小 = 2:1  将来控制背景图的移动来实现放大的效果查看 background-position
    background-size: 800px 800px;
    background-color: #f8f8f8;
  }

  // 半透明遮罩层
  .layer {
    width: 200px;
    height: 200px;
    background: rgba(0, 0, 0, 0.2);
    // 绝对定位 然后跟随咱们鼠标控制left和top属性就可以让滑块移动起来
    left: 0;
    top: 0;
    position: absolute;
  }

  // 缩略图区
  .small {
    width: 80px;

    li {
      width: 68px;
      height: 68px;
      margin-left: 12px;
      margin-bottom: 15px;
      // 鼠标放上去显示小手，告诉用户可以交互
      cursor: pointer;

      // 激活状态样式
      &:hover,
      &.active {
        border: 2px solid $xtxColor;
      }
    }
  }
}
</style>