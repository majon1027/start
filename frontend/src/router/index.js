// 导入依赖
import { createRouter, createWebHistory } from 'vue-router'
// 导入您的组件
import LoginView from '../views/LoginView.vue'

// 定义路由
const routes = [
    {
        path: '/',
        name: 'login',
        component: LoginView
    },
    {
        path: '/about',
        name: 'about',
        component: () => import('../views/AboutView.vue')
    }
]

// 创建路由实例
const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes
})

export default router