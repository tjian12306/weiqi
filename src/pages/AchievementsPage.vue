<template>
  <MainLayout>
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-800">我的成就</h1>
      <p class="text-gray-600 mt-2">记录你在围棋学习中获得的成就和进步</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div 
        v-for="achievement in achievements" 
        :key="achievement.id"
        class="bg-white rounded-lg shadow-md overflow-hidden"
        :class="{ 'opacity-60 grayscale': !achievement.unlocked }"
      >
        <div class="h-2" :class="achievement.unlocked ? 'bg-primary' : 'bg-gray-300'"></div>
        <div class="p-6">
          <div class="flex items-center mb-4">
            <div class="text-3xl mr-3">{{ achievement.icon }}</div>
            <div>
              <h3 class="font-bold">{{ achievement.title }}</h3>
              <p class="text-sm text-gray-600">{{ achievement.description }}</p>
            </div>
          </div>
          
          <div class="mt-2">
            <div class="flex justify-between text-sm mb-1">
              <span>进度</span>
              <span>{{ achievement.progress }}/{{ achievement.target }}</span>
            </div>
            <div class="w-full bg-gray-200 rounded-full h-2">
              <div 
                class="h-full rounded-full transition-all duration-500"
                :class="achievement.unlocked ? 'bg-primary' : 'bg-blue-400'"
                :style="{ width: `${(achievement.progress / achievement.target) * 100}%` }"
              ></div>
            </div>
          </div>
          
          <div class="mt-4 flex justify-between items-center">
            <span 
              :class="[
                'px-2 py-1 rounded-full text-xs font-medium', 
                achievement.unlocked ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'
              ]"
            >
              {{ achievement.unlocked ? '已解锁' : '未解锁' }}
            </span>
            <span class="text-sm text-gray-500">{{ achievement.date || '未完成' }}</span>
          </div>
        </div>
      </div>
    </div>
  </MainLayout>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import MainLayout from '../layouts/MainLayout.vue';

interface Achievement {
  id: number;
  title: string;
  description: string;
  icon: string;
  progress: number;
  target: number;
  unlocked: boolean;
  date?: string;
}

const achievements = ref<Achievement[]>([
  {
    id: 1,
    title: '初学围棋',
    description: '完成第一课围棋入门课程',
    icon: '🎓',
    progress: 1,
    target: 1,
    unlocked: true,
    date: '2025/09/21'
  },
  {
    id: 2,
    title: '气的掌握者',
    description: '成功完成气的概念练习',
    icon: '💨',
    progress: 1,
    target: 1,
    unlocked: true,
    date: '2025/09/21'
  },
  {
    id: 3,
    title: '围棋小能手',
    description: '完成所有基础课程',
    icon: '🏆',
    progress: 2,
    target: 5,
    unlocked: false
  },
  {
    id: 4,
    title: '吃子高手',
    description: '在吃子练习中连续成功5次',
    icon: '🎯',
    progress: 3,
    target: 5,
    unlocked: false
  },
  {
    id: 5,
    title: '围地专家',
    description: '在围地练习中达到10分',
    icon: '🏞️',
    progress: 4,
    target: 10,
    unlocked: false
  },
  {
    id: 6,
    title: '围棋解题王',
    description: '解决20个围棋题目',
    icon: '🧩',
    progress: 5,
    target: 20,
    unlocked: false
  }
]);
</script>