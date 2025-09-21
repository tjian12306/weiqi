<template>
  <MainLayout>
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-800">围棋练习</h1>
      <p class="text-gray-600 mt-2">在这里练习围棋技巧，巩固所学知识</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
      <!-- 练习模式选择 -->
      <div class="bg-white p-6 rounded-lg shadow-md">
        <h2 class="text-xl font-bold mb-4">选择练习模式</h2>
        
        <div class="space-y-4">
          <div 
            class="border-2 border-gray-200 rounded-lg p-4 cursor-pointer hover:border-primary transition-colors"
            :class="{ 'border-primary bg-green-50': selectedMode === 'capture' }"
            @click="selectMode('capture')"
          >
            <div class="flex items-center">
              <div class="text-2xl mr-3">🎯</div>
              <div>
                <h3 class="font-semibold">吃子练习</h3>
                <p class="text-sm text-gray-600">练习如何吃掉对方的棋子</p>
              </div>
            </div>
          </div>
          
          <div 
            class="border-2 border-gray-200 rounded-lg p-4 cursor-pointer hover:border-primary transition-colors"
            :class="{ 'border-primary bg-green-50': selectedMode === 'territory' }"
            @click="selectMode('territory')"
          >
            <div class="flex items-center">
              <div class="text-2xl mr-3">🏞️</div>
              <div>
                <h3 class="font-semibold">围地练习</h3>
                <p class="text-sm text-gray-600">学习如何围地和保护领地</p>
              </div>
            </div>
          </div>
          
          <div 
            class="border-2 border-gray-200 rounded-lg p-4 cursor-pointer hover:border-primary transition-colors"
            :class="{ 'border-primary bg-green-50': selectedMode === 'puzzle' }"
            @click="selectMode('puzzle')"
          >
            <div class="flex items-center">
              <div class="text-2xl mr-3">🧩</div>
              <div>
                <h3 class="font-semibold">围棋题目</h3>
                <p class="text-sm text-gray-600">解决各种围棋情境题目</p>
              </div>
            </div>
          </div>
        </div>
        
        <div class="mt-6">
          <button 
            @click="startPractice" 
            class="btn btn-primary w-full"
            :disabled="!selectedMode"
          >
            开始练习
          </button>
        </div>
      </div>
      
      <!-- 练习区域 -->
      <div class="bg-white p-6 rounded-lg shadow-md">
        <div v-if="!practiceStarted" class="flex flex-col items-center justify-center h-64">
          <div class="text-6xl mb-4 opacity-30">👈</div>
          <p class="text-gray-500">请选择一个练习模式开始</p>
        </div>
        
        <div v-else>
          <div class="flex justify-between items-center mb-4">
            <h2 class="text-xl font-bold">{{ practiceTitles[selectedMode] }}</h2>
            <span class="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
              难度: {{ currentLevel }}
            </span>
          </div>
          
          <p class="mb-4">{{ practiceInstructions[selectedMode] }}</p>
          
          <GoBoard 
            :size="9"
            :initialStones="practiceStones"
            :nextMoves="practiceNextMoves"
            :interactive="true"
            ref="practiceBoardRef"
            @stone-placed="handlePracticeStonePlaced"
            @correct-move="handlePracticeCorrectMove"
            @wrong-move="handlePracticeWrongMove"
          />
          
          <div class="flex justify-between mt-4">
            <button @click="resetPractice" class="btn bg-red-500 text-white hover:bg-red-600">
              重置
            </button>
            <button @click="showPracticeHint" class="btn bg-blue-500 text-white hover:bg-blue-600">
              提示
            </button>
          </div>
          
          <div v-if="practiceMessage" :class="['mt-4 p-3 rounded text-center', practiceMessageClass]">
            {{ practiceMessage }}
          </div>
        </div>
      </div>
    </div>
  </MainLayout>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import MainLayout from '../layouts/MainLayout.vue';
import GoBoard from '../components/board/GoBoard.vue';
import type { Stone } from '../stores/lesson';

// 练习模式
const selectedMode = ref<'capture' | 'territory' | 'puzzle' | null>(null);
const practiceStarted = ref(false);
const currentLevel = ref(1);
const practiceMessage = ref('');
const practiceMessageClass = ref('');
const practiceBoardRef = ref<InstanceType<typeof GoBoard> | null>(null);

// 练习数据
const practiceStones = ref<Stone[]>([]);
const practiceNextMoves = ref<Stone[]>([]);

// 练习模式标题
const practiceTitles = {
  capture: '吃子练习',
  territory: '围地练习',
  puzzle: '围棋题目'
};

// 练习说明
const practiceInstructions = {
  capture: '找出正确的位置吃掉对方的棋子。黑方先行。',
  territory: '选择最佳位置围地或保护自己的领地。',
  puzzle: '解决这个围棋题目，找出最佳的一手棋。'
};

// 选择练习模式
const selectMode = (mode: 'capture' | 'territory' | 'puzzle') => {
  selectedMode.value = mode;
};

// 开始练习
const startPractice = () => {
  if (!selectedMode.value) return;
  
  practiceStarted.value = true;
  practiceMessage.value = '';
  
  // 根据不同模式设置不同的练习内容
  switch (selectedMode.value) {
    case 'capture':
      setupCaptureExercise();
      break;
    case 'territory':
      setupTerritoryExercise();
      break;
    case 'puzzle':
      setupPuzzleExercise();
      break;
  }
};

// 设置吃子练习
const setupCaptureExercise = () => {
  // 简单的吃子练习：白棋被黑棋包围，只差一子
  practiceStones.value = [
    { x: 4, y: 4, color: 'white' },
    { x: 3, y: 4, color: 'black' },
    { x: 5, y: 4, color: 'black' },
    { x: 4, y: 3, color: 'black' }
  ];
  
  // 正确的下一步是在(4,5)位置落子
  practiceNextMoves.value = [
    { x: 4, y: 5, color: 'black' }
  ];
};

// 设置围地练习
const setupTerritoryExercise = () => {
  // 简单的围地练习
  practiceStones.value = [
    { x: 3, y: 3, color: 'black' },
    { x: 4, y: 3, color: 'black' },
    { x: 5, y: 3, color: 'black' },
    { x: 3, y: 4, color: 'black' },
    { x: 5, y: 4, color: 'black' },
    { x: 3, y: 5, color: 'black' },
    { x: 4, y: 5, color: 'black' },
    { x: 5, y: 5, color: 'black' },
  ];
  
  // 正确的下一步是在(4,4)位置落子完成围地
  practiceNextMoves.value = [
    { x: 4, y: 4, color: 'black' }
  ];
};

// 设置题目练习
const setupPuzzleExercise = () => {
  // 简单的题目练习
  practiceStones.value = [
    { x: 3, y: 3, color: 'black' },
    { x: 4, y: 3, color: 'black' },
    { x: 2, y: 4, color: 'black' },
    { x: 5, y: 4, color: 'white' },
    { x: 3, y: 5, color: 'black' },
    { x: 4, y: 5, color: 'white' },
    { x: 5, y: 5, color: 'white' }
  ];
  
  // 正确的下一步
  practiceNextMoves.value = [
    { x: 4, y: 4, color: 'black' }
  ];
};

// 处理练习中的落子
const handlePracticeStonePlaced = (stone: Stone) => {
  console.log('Practice stone placed:', stone);
};

// 处理正确的落子
const handlePracticeCorrectMove = () => {
  practiceMessage.value = '太棒了！你找到了正确的解法！';
  practiceMessageClass.value = 'bg-green-100 text-green-800';
  
  // 延迟后进入下一关
  setTimeout(() => {
    currentLevel.value++;
    resetPractice();
  }, 2000);
};

// 处理错误的落子
const handlePracticeWrongMove = () => {
  practiceMessage.value = '这不是最佳选择，再试一次吧！';
  practiceMessageClass.value = 'bg-red-100 text-red-800';
};

// 重置练习
const resetPractice = () => {
  if (practiceBoardRef.value) {
    practiceBoardRef.value.resetBoard();
  }
  practiceMessage.value = '';
  
  // 根据当前模式重新设置练习
  if (selectedMode.value === 'capture') {
    setupCaptureExercise();
  } else if (selectedMode.value === 'territory') {
    setupTerritoryExercise();
  } else if (selectedMode.value === 'puzzle') {
    setupPuzzleExercise();
  }
};

// 显示提示
const showPracticeHint = () => {
  if (practiceBoardRef.value) {
    practiceBoardRef.value.showHint();
  }
};
</script>