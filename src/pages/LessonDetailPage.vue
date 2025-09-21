<template>
  <MainLayout>
    <div v-if="currentLesson" class="lesson-detail">
      <div class="mb-6 flex justify-between items-center">
        <h1 class="text-3xl font-bold text-gray-800">{{ currentLesson.title }}</h1>
        <div class="flex space-x-2">
          <button @click="prevStep" :disabled="currentStepIndex === 0" class="btn bg-gray-200 hover:bg-gray-300 disabled:opacity-50">
            上一步
          </button>
          <button @click="nextStep" class="btn btn-primary">
            {{ isLastStep ? '完成课程' : '下一步' }}
          </button>
        </div>
      </div>

      <div class="progress-bar bg-gray-200 h-2 rounded-full mb-8">
        <div 
          class="bg-primary h-full rounded-full transition-all duration-300"
          :style="{ width: `${(currentStepIndex + 1) / currentLesson.content.length * 100}%` }"
        ></div>
      </div>

      <div class="flex flex-col lg:flex-row gap-8">
        <!-- 左侧内容区 -->
        <div class="lg:w-1/2">
          <div v-if="currentStep" class="bg-white p-6 rounded-lg shadow-md">
            <!-- 文本内容 -->
            <div v-if="currentStep.type === 'text'" class="prose max-w-none">
              <p class="text-lg">{{ currentStep.content }}</p>
            </div>

            <!-- 视频内容 -->
            <div v-else-if="currentStep.type === 'video'" class="aspect-video bg-gray-100 rounded">
              <video 
                :src="currentStep.content" 
                controls 
                class="w-full h-full rounded"
                poster="/images/video-poster.jpg"
              ></video>
            </div>

            <!-- 测验内容 -->
            <div v-else-if="currentStep.type === 'quiz'" class="quiz-container">
              <QuizComponent
                :question="currentStep.content"
                :options="currentStep.quizOptions || []"
                :correctAnswer="currentStep.quizAnswer || 0"
                :feedback="currentStep.feedback || ''"
                @answer="handleQuizAnswer"
                @next="nextStep"
              />
            </div>
          </div>
        </div>

        <!-- 右侧棋盘区 -->
        <div class="lg:w-1/2">
          <div class="bg-white p-6 rounded-lg shadow-md">
            <div v-if="currentStep && currentStep.boardState" class="mb-4">
              <p class="text-gray-700 mb-4">{{ currentStep.content }}</p>
              <GoBoard 
                :size="currentStep.boardState.size" 
                :initialStones="currentStep.boardState.stones"
                :nextMoves="currentStep.boardState.nextMoves || []"
                :interactive="true"
                ref="boardRef"
                @stone-placed="handleStonePlaced"
                @correct-move="handleCorrectMove"
                @wrong-move="handleWrongMove"
              />
            </div>
            <div v-else class="flex flex-col items-center justify-center p-8">
              <img src="/images/weiqi-logo.svg" alt="围棋" class="w-32 h-32 mb-4 opacity-20" />
              <p class="text-gray-500 text-center">当前步骤没有棋盘演示</p>
            </div>

            <div class="flex justify-center mt-4 space-x-4">
              <button @click="resetBoard" class="btn bg-red-500 text-white hover:bg-red-600">
                重置棋盘
              </button>
              <button @click="showHint" class="btn bg-blue-500 text-white hover:bg-blue-600">
                提示
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="flex flex-col items-center justify-center py-12">
      <div class="text-4xl text-gray-300 mb-4">😕</div>
      <h2 class="text-2xl font-bold text-gray-700 mb-2">课程未找到</h2>
      <p class="text-gray-600 mb-6">抱歉，您请求的课程不存在或已被移除</p>
      <router-link to="/lessons" class="btn btn-primary">
        返回课程列表
      </router-link>
    </div>
  </MainLayout>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { storeToRefs } from 'pinia';
import MainLayout from '../layouts/MainLayout.vue';
import GoBoard from '../components/board/GoBoard.vue';
import QuizComponent from '../components/lessons/QuizComponent.vue';
import { useLessonStore } from '../stores/lesson';
import type { Stone } from '../stores/lesson';

const route = useRoute();
const router = useRouter();
const lessonStore = useLessonStore();
const { currentLesson, currentStep, currentStepIndex } = storeToRefs(lessonStore);
const boardRef = ref<InstanceType<typeof GoBoard> | null>(null);
const showFeedback = ref(false);
const feedbackMessage = ref('');
const feedbackType = ref<'success' | 'error'>('success');

// 获取课程ID
const lessonId = computed(() => {
  const id = Number(route.params.id);
  return isNaN(id) ? null : id;
});

// 判断是否为最后一步
const isLastStep = computed(() => {
  if (!currentLesson.value) return true;
  return currentStepIndex.value === currentLesson.value.content.length - 1;
});

// 加载课程
onMounted(() => {
  if (lessonId.value) {
    lessonStore.setCurrentLesson(lessonId.value);
  }
});

// 下一步
const nextStep = () => {
  if (isLastStep.value) {
    // 完成课程
    if (currentLesson.value) {
      lessonStore.completeLesson(currentLesson.value.id);
      // 更新本地存储
      localStorage.setItem(`lesson_${currentLesson.value.id}_completed`, 'true');
      router.push('/lessons');
    }
  } else {
    lessonStore.nextStep();
    showFeedback.value = false;
  }
};

// 上一步
const prevStep = () => {
  lessonStore.prevStep();
  showFeedback.value = false;
};

// 重置棋盘
const resetBoard = () => {
  if (boardRef.value) {
    boardRef.value.resetBoard();
    showFeedback.value = false;
  }
};

// 显示提示
const showHint = () => {
  if (boardRef.value) {
    boardRef.value.showHint();
    
    // 3秒后隐藏提示
    setTimeout(() => {
      if (boardRef.value) {
        boardRef.value.hintPoints = [];
      }
    }, 3000);
  }
};

// 处理落子事件
const handleStonePlaced = (stone: Stone) => {
  console.log('Stone placed:', stone);
};

// 处理正确落子
const handleCorrectMove = () => {
  console.log('Correct move!');
  showFeedback.value = true;
  feedbackMessage.value = '正确！这是最佳的一步棋。';
  feedbackType.value = 'success';
  
  // 2秒后自动进入下一步
  setTimeout(() => {
    if (!isLastStep.value) {
      nextStep();
    }
  }, 2000);
};

// 处理错误落子
const handleWrongMove = () => {
  console.log('Wrong move!');
  showFeedback.value = true;
  feedbackMessage.value = '这不是最佳选择，请再试一次或查看提示。';
  feedbackType.value = 'error';
};

// 处理测验答案
const handleQuizAnswer = (isCorrect: boolean) => {
  showFeedback.value = true;
  if (isCorrect) {
    feedbackMessage.value = '回答正确！';
    feedbackType.value = 'success';
  } else {
    feedbackMessage.value = '回答错误，请再想想。';
    feedbackType.value = 'error';
  }
};
</script>

<style scoped>
.lesson-detail {
  animation: fadeIn 0.5s ease-in-out;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>