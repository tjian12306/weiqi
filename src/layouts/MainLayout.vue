<template>
  <div class="min-h-screen flex flex-col">
    <header class="bg-white shadow">
      <div class="py-4">
        <nav class="flex items-center justify-between">
          <div class="flex items-center">
            <router-link to="/" class="text-2xl font-bold text-primary">幼儿围棋教学</router-link>
          </div>
          <div class="flex space-x-4">
            <router-link to="/lessons" class="btn btn-primary">课程</router-link>
            <router-link to="/practice" class="btn btn-secondary">练习</router-link>
            <router-link to="/achievements" class="btn">成就</router-link>
          </div>
        </nav>
      </div>
    </header>

    <main class="flex-grow py-6">
      <slot></slot>
    </main>

    <footer class="bg-gray-100 py-4">
      <div class="text-center text-gray-500">
        <p>幼儿围棋教学应用 - 循序渐进学习围棋</p>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
// 主布局组件
</script>