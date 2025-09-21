<template>
  <MainLayout>
    <div class="flex flex-col md:flex-row gap-8 items-center">
      <div class="md:w-1/2">
        <h1 class="text-4xl font-bold text-gray-800 mb-4">欢迎来到幼儿围棋世界</h1>
        <p class="text-lg text-gray-600 mb-6">
          通过有趣的互动方式，循序渐进地学习围棋的基本规则和技巧。
          适合4-8岁的幼儿开启围棋学习之旅。
        </p>
        <div class="flex space-x-4">
          <router-link to="/lessons" class="btn btn-primary text-lg px-6 py-3">
            开始学习
          </router-link>
          <router-link to="/practice" class="btn btn-secondary text-lg px-6 py-3">
            练习模式
          </router-link>
        </div>
      </div>
      <div class="md:w-1/2">
        <div class="bg-board rounded-lg shadow-lg p-4 aspect-square max-w-md mx-auto">
          <div class="relative w-full h-full">
            <!-- 简单的棋盘预览 -->
            <div class="absolute inset-0 grid grid-cols-9 grid-rows-9">
              <template v-for="y in 9" :key="`row-${y}`">
                <template v-for="x in 9" :key="`${x}-${y}`">
                  <div class="relative">
                    <div class="absolute inset-0 flex items-center justify-center">
                      <div class="absolute w-full h-0.5 bg-board-border"></div>
                      <div class="absolute h-full w-0.5 bg-board-border"></div>
                      <div v-if="isSpecialPoint(x, y)" class="w-2 h-2 rounded-full bg-board-border"></div>
                    </div>
                  </div>
                </template>
              </template>
            </div>
            <!-- 示例棋子 -->
            <div class="absolute" style="top: 22%; left: 22%">
              <div class="w-6 h-6 rounded-full bg-black shadow-md"></div>
            </div>
            <div class="absolute" style="top: 44%; left: 44%">
              <div class="w-6 h-6 rounded-full bg-white border border-gray-400 shadow-md"></div>
            </div>
            <div class="absolute" style="top: 66%; left: 22%">
              <div class="w-6 h-6 rounded-full bg-black shadow-md"></div>
            </div>
            <div class="absolute" style="top: 22%; left: 66%">
              <div class="w-6 h-6 rounded-full bg-white border border-gray-400 shadow-md"></div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="mt-16">
      <h2 class="text-2xl font-bold text-center mb-8">学习特色</h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div class="bg-white p-6 rounded-lg shadow-md">
          <div class="text-primary text-4xl mb-4">🎓</div>
          <h3 class="text-xl font-semibold mb-2">循序渐进</h3>
          <p>从最基础的概念开始，一步步引导幼儿理解围棋规则和技巧。</p>
        </div>
        <div class="bg-white p-6 rounded-lg shadow-md">
          <div class="text-primary text-4xl mb-4">🎮</div>
          <h3 class="text-xl font-semibold mb-2">互动学习</h3>
          <p>通过互动棋盘和小游戏，让幼儿在实践中掌握围棋知识。</p>
        </div>
        <div class="bg-white p-6 rounded-lg shadow-md">
          <div class="text-primary text-4xl mb-4">🏆</div>
          <h3 class="text-xl font-semibold mb-2">成就系统</h3>
          <p>完成学习任务获得奖励，激发幼儿持续学习的兴趣和动力。</p>
        </div>
      </div>
    </div>
  </MainLayout>
</template>

<script setup lang="ts">
import MainLayout from '../layouts/MainLayout.vue';

// 判断是否为星位点
const isSpecialPoint = (x: number, y: number): boolean => {
  // 9x9棋盘的星位点
  return (
    (x === 3 && y === 3) ||
    (x === 3 && y === 7) ||
    (x === 7 && y === 3) ||
    (x === 7 && y === 7) ||
    (x === 5 && y === 5)
  );
};
</script>