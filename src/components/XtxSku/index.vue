<!-- sku组件 -->

<script setup>
import { onMounted, toRef, watchEffect } from 'vue'
// 导入求子集算法
import getPowerSet from './power-set'
import { get } from '@vueuse/core'

const spliter = '★'

// 父传递具体商品信息
const props = defineProps({
  goods: {
    type: Object,
    default: () => ({ specs: [], skus: [] })
  }
})

// 子传递信息给父组件 选中规格的sku信息
const emit = defineEmits(['change'])
// 商品信息
const goods = toRef(props, 'goods')
// 规格路径映射表
let pathMap = {}

// onMounted(() => {
// console.log(getPathMap(goods.value.skus))

// })

// 生成sku路径映射表
const getPathMap = (skus) => {
  const pathMap = {}
  if (skus && skus.length > 0) {
    skus.forEach((sku) => {
      // 只处理有库存的sku
      if (!sku.inventory) return

      // 获取当前sku的规格值名称数组
      const specs = sku.specs.map(spec => spec.valueName)
      // 求子集 - 生成所有可能的规格组合
      const powerSet = getPowerSet(specs)

      // 生成最终的路径字典对象
      powerSet.forEach((set) => {
        // 初始化key
        const key = set.join(spliter)
        // 如果已经存在当前key, 就往数组里面直接添加value - skuId
        if (!pathMap[key]) {
          pathMap[key] = [sku.id]
        }
        else {
          // 否则新建一个key, value是一个数组, 数组里面添加当前skuId
          pathMap[key].push(sku.id)
        }
      })
    })
  }

  return pathMap
}

// 初始化禁用状态 - 此时全是单个规格值的禁用状态
// specs - 规格信息数组
// pathMap - 规格路径映射表
const initDisabledStatus = (specs, pathMap) => {
  if (!specs || specs.length === 0) return
  // 遍历规格信息的名字
  specs.forEach((spec) => {
    spec.values.forEach((val) => {
      // 如果匹配上了 则不禁用
      if(pathMap[val.name]) {
        val.disabled = false
      }
      // 没有匹配上 则禁用
      else {
        val.disabled = true
      }
    })
  })
}

// 获取选择的规格值数组
const getSelectedArr = (specs) => {
  const selectedArr = []
  // 遍历规格信息数组 获取每一排规格值中被选中的项的名字
  specs.forEach((spec, index) => {
    // find方法找到被选中的项 如果没有找到 则返回undefined
    const selectedVal = spec.values.find(val => val.selected)
    // 添加到selectedArr数组中 如果没有选中项 则添加undefined
    selectedArr[index] = selectedVal ? selectedVal.name : undefined
  })

  return selectedArr
}

// 更新禁用状态 - 根据当前选中的规格值数组 以及 规格路径映射表 来更新每个规格值的禁用状态
const updateDisabledStatus = (specs, pathMap) => {
  specs.forEach((item, index) => {
    // 返回当前选中的规格值数组
    const selectedArr = getSelectedArr(specs)
    // 遍历当前规格值数组 
    // 如果当前项没有被选中 
    // 则获取当前项的名字 以及 当前选中的规格值数组 生成key 在规格路径映射表中查找 
    item.values.forEach((val) => {
      if (!val.selected) {
        selectedArr[index] = val.name
        // const key = selectedArr.filter(Boolean).join(spliter)
        // 用spliter拼接
        const key = selectedArr.filter(value => value).join(spliter)
        // 找到就不禁用，找不到就禁用
        val.disabled = !pathMap[key]
      }
    })
  })
}

// 立即执行一次你传进去的函数，并自动收集函数里用到的响应式数据；
// 以后这些数据一变化，它就会再执行一次
// 类似于监听
watchEffect(() => {
  pathMap = getPathMap(goods.value.skus)
  initDisabledStatus(goods.value.specs, pathMap)
})

// 点击规格值 - 修改选择状态
// item - 同一排规格信息对象
// val - 当前点击项
const clickSpecs = (item, val) => {
  // 如果是禁用状态 则不做任何操作
  if (val.disabled) return

  // 如果当前点击项已选中，则取消选中
  if (val.selected) {
    val.selected = false
  } 
  // 否则选中当前项，并取消同一排其他项的选中状态
  else {
    // 先将其他规格值的选中状态取消
    item.values.forEach((buttonValue) => {
      buttonValue.selected = false
    })
    // 再将当前规格值的选中状态设置为true
    val.selected = true
  }

  // 切换选中状态后 更新禁用状态
  updateDisabledStatus(goods.value.specs, pathMap)

  // 获取当前选中的规格数组, 过滤掉包含undefined的项, 也就是选择完整的规格项
  const selectedArr = getSelectedArr(goods.value.specs).filter(item => item !== undefined)

  // 如果选中的规格值数组的长度等于总的规格项的长度 说明选择完整了 
  // 可以根据选中的规格值数组在规格路径映射表中找到对应的skuId
  if (selectedArr.length === goods.value.specs.length) {
    // 获取skuIds - 在pathMap中根据选中的规格值数组生成key来获取对应的skuId数组
    const skuIds = pathMap[selectedArr.join(spliter)]
    // 如果没有找到对应的skuId 则说明没有库存 直接返回
    if (!skuIds || skuIds.length === 0) {
      emit('change', {})
      return
    }

    // 根据skuId在商品的skus数组中找到对应的sku对象
    const sku = goods.value.skus.find(skuItem => skuItem.id === skuIds[0])
    if (!sku) {
      emit('change', {})
      return
    }

    // 将选中的规格值数组 以及 对应的skuId 以及 其他sku信息通过事件传递给父组件
    emit('change', {
      skuId: sku.id,
      price: sku.price,
      oldPrice: sku.oldPrice,
      inventory: sku.inventory,
      specsText: sku.specs.reduce((prev, current) => {
        return `${prev} ${current.name}：${current.valueName}`
      }, '').trim()
    })
  } else {
    emit('change', {})
  }
}
</script>

<template>
  <div class="goods-sku">
    <dl v-for="item in goods.specs" :key="item.id">
      <dt>{{ item.name }}</dt>
      <dd>
        <template v-for="val in item.values" :key="val.name">
          <!-- 规格值选择状态 selected - class属性与 val.selected有关 @click="clickSpecs(item, val)" 交互 -->
          <!-- 规格禁用状态 - disabled - class属性与 val.disabled有关 -->
          <img :class="{ selected: val.selected, disabled: val.disabled }" @click="clickSpecs(item, val)"
            v-if="val.picture" :src="val.picture" />
          <span :class="{ selected: val.selected, disabled: val.disabled }" @click="clickSpecs(item, val)" v-else>{{ val.name }}</span>
        </template>
      </dd>
    </dl>
  </div>
</template>

<style scoped lang="scss">
@mixin sku-state-mixin {
  border: 1px solid #e4e4e4;
  margin-right: 10px;
  cursor: pointer;

  &.selected {
    border-color: $xtxColor;
  }

  &.disabled {
    opacity: 0.6;
    border-style: dashed;
    cursor: not-allowed;
  }
}

.goods-sku {
  padding-left: 10px;
  padding-top: 20px;

  dl {
    display: flex;
    padding-bottom: 20px;
    align-items: center;

    dt {
      width: 50px;
      color: #999;
    }

    dd {
      flex: 1;
      color: #666;

      >img {
        width: 50px;
        height: 50px;
        margin-bottom: 4px;
        @include sku-state-mixin;
      }

      >span {
        display: inline-block;
        height: 30px;
        line-height: 28px;
        padding: 0 20px;
        margin-bottom: 4px;
        @include sku-state-mixin;
      }
    }
  }
}
</style>


