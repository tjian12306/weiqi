<template>
  <MainLayout>
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-800">围棋课程</h1>
      <p class="text-gray-600 mt-2">选择一个课程开始学习围棋的基本知识和技巧</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div 
        v-for="lesson in lessons" 
        :key="lesson.id" 
        class="bg-white rounded-lg shadow-md overflow-hidden transition-transform hover:scale-105"
      >
        <div class="h-3 bg-primary"></div>
        <div class="p-6">
          <div class="flex justify-between items-center mb-4">
            <h2 class="text-xl font-bold">{{ lesson.title }}</h2>
            <span 
              :class="[
                'px-2 py-1 rounded-full text-xs font-medium', 
                lesson.completed ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
              ]"
            >
              {{ lesson.completed ? '已完成' : '未完成' }}
            </span>
          </div>
          <p class="text-gray-600 mb-4">{{ lesson.description }}</p>
          <div class="flex items-center mb-4">
            <div class="flex">
              <span 
                v-for="i in lesson.level" 
                :key="i" 
                class="text-yellow-400"
              >★</span>
              <span 
                v-for="i in 5 - lesson.level" 
                :key="i + lesson.level" 
                class="text-gray-300"
              >★</span>
            </div>
            <span class="ml-2 text-sm text-gray-500">难度</span>
          </div>
          <router-link 
            :to="`/lesson/${lesson.id}`" 
            class="btn btn-primary w-full text-center"
          >
            {{ lesson.completed ? '复习课程' : '开始学习' }}
          </router-link>
        </div>
      </div>
    </div>
  </MainLayout>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia';
import MainLayout from '../layouts/MainLayout.vue';
import { useLessonStore } from '../stores/lesson';

const lessonStore = useLessonStore();
const { lessons } = storeToRefs(lessonStore);
</script>