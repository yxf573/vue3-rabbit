// createRouter：创建router实例对象
// createWebHistory：创建history模式的路由

import { createRouter, createWebHistory } from 'vue-router'
import Login from '@/views/Login/index.vue'
import Layout from '@/views/Layout/index.vue'
import Home from '@/views/Home/index.vue'
import Category from '@/views/Category/index.vue'
// 子类别的组件路由关系
import SubCategory from '@/views/SubCategory/index.vue'
import Detail from '@/views/Detail/index.vue'
import CartList from '@/views/CartList/index.vue'
import Checkout from '@/views/Checkout/index.vue'
import Pay from '@/views/Pay/index.vue'
import PayBack from '@/views/Pay/PayBack.vue'
import Member from '@/views/Member/index.vue'
import UserInfo from '@/views/Member/components/UserInfo.vue'
import UserOrder from '@/views/Member/components/UserOrder.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  // path和component对应关系的位置
  routes: [
    {
      path: '/',
      component: Layout,
      children: [
        {
          path: '',
          component: Home
        },
        {
          // 导航路由参数:id
          path: 'category/:id',
          component: Category
        },
        {
          // 子类别 二级路由
          path: 'category/sub/:id',
          component: SubCategory
        },
        // 商品详情页路由
        {
          path: 'detail/:id',
          component: Detail
        },
        // 购物车路由
        {
          path: 'cartlist',
          component: CartList
        },
        // 结算页路由 二级路由
        {
          path: 'checkout',
          component: Checkout
        },
        // 支付页面路由
        {
          path: 'pay',
          component: Pay
        },
        // 支付回退路径
        {
          path: 'paycallback',
          component: PayBack
        },
        // 会员中心路由 二级路由
        {
          path: 'member',
          component: Member,
          children: [
            // 三级路由 默认路由 个人信息
            {
              path: '',
              component: UserInfo
            },
            // 三级路由 我的订单
            {
              path: 'order',
              component: UserOrder
            }
          ]
        }
      ]
    },
    // 登录 一级路由
    {
      path: '/login',
      component: Login
    }
  ],
  // 路由滚动行为定制 实现路由切换回到顶部
  scrollBehavior() {
    return {
      top: 0
    }
  }
})

export default router
