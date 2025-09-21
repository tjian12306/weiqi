import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../pages/HomePage.vue')
  },
  {
    path: '/lessons',
    name: 'Lessons',
    component: () => import('../pages/LessonsPage.vue')
  },
  {
    path: '/lesson/:id',
    name: 'Lesson',
    component: () => import('../pages/LessonDetailPage.vue'),
    props: true
  },
  {
    path: '/practice',
    name: 'Practice',
    component: () => import('../pages/PracticePage.vue')
  },
  {
    path: '/achievements',
    name: 'Achievements',
    component: () => import('../pages/AchievementsPage.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router