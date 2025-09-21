<template>
  <div class="quiz-container">
    <h3 class="text-xl font-semibold mb-4">{{ question }}</h3>
    
    <div class="space-y-3">
      <div 
        v-for="(option, index) in options" 
        :key="index"
        class="p-3 border rounded-lg cursor-pointer transition-all"
        :class="{
          'border-gray-300 hover:border-[#4CAF50]': selectedOption === null,
          'border-[#4CAF50] bg-[#4CAF50] bg-opacity-10': selectedOption === index,
          'border-green-500 bg-green-100': showResult && index === correctAnswer,
          'border-red-500 bg-red-100': showResult && selectedOption === index && index !== correctAnswer
        }"
        @click="selectOption(index)"
      >
        <div class="flex items-center">
          <div class="w-6 h-6 rounded-full flex items-center justify-center mr-3"
               :class="{
                 'bg-gray-200': selectedOption !== index,
                 'bg-[#4CAF50] text-white': selectedOption === index
               }">
            {{ String.fromCharCode(65 + index) }}
          </div>
          <div>{{ option }}</div>
        </div>
      </div>
    </div>
    
    <div class="mt-6 flex justify-between">
      <button 
        @click="checkAnswer" 
        class="px-4 py-2 rounded-md font-medium transition-colors bg-[#4CAF50] text-white hover:bg-opacity-90 disabled:opacity-50 disabled:cursor-not-allowed" 
        :disabled="selectedOption === null || showResult"
      >
        提交答案
      </button>
      
      <button 
        v-if="showResult" 
        @click="$emit('next')" 
        class="px-4 py-2 rounded-md font-medium transition-colors bg-green-500 text-white hover:bg-green-600"
      >
        继续学习
      </button>
    </div>
    
    <div v-if="showResult" class="mt-4 p-4 rounded-lg" :class="isCorrect ? 'bg-green-100' : 'bg-red-100'">
      <p class="font-medium" :class="isCorrect ? 'text-green-700' : 'text-red-700'">
        {{ isCorrect ? '回答正确！' : '回答错误！' }}
      </p>
      <p class="mt-2">{{ feedback }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';

const props = defineProps<{
  question: string;
  options: string[];
  correctAnswer: number;
  feedback?: string;
}>();

const emit = defineEmits<{
  (e: 'answer', isCorrect: boolean): void;
  (e: 'next'): void;
}>();

const selectedOption = ref<number | null>(null);
const showResult = ref(false);
const isCorrect = computed(() => selectedOption.value === props.correctAnswer);

const selectOption = (index: number) => {
  if (!showResult.value) {
    selectedOption.value = index;
  }
};

const checkAnswer = () => {
  if (selectedOption.value !== null) {
    showResult.value = true;
    emit('answer', isCorrect.value);
  }
};
</script>