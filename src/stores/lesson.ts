import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface Lesson {
  id: number
  title: string
  description: string
  level: number
  completed: boolean
  content: LessonContent[]
}

export interface LessonContent {
  type: 'text' | 'video' | 'board' | 'quiz'
  content: string
  boardState?: BoardState
  quizOptions?: string[]
  quizAnswer?: number
}

export interface BoardState {
  size: number
  stones: Stone[]
  nextMoves?: Stone[]
}

export interface Stone {
  x: number
  y: number
  color: 'black' | 'white'
}

export const useLessonStore = defineStore('lesson', () => {
  const currentLessonId = ref<number | null>(null)
  const currentStepIndex = ref(0)
  const lessons = ref<Lesson[]>([
    {
      id: 1,
      title: '认识围棋',
      description: '了解围棋的起源和基本规则',
      level: 1,
      completed: false,
      content: [
        {
          type: 'text',
          content: '围棋是一种起源于中国的古老棋类游戏，有着悠久的历史。围棋使用方形棋盘和黑白两色的棋子进行对弈。'
        },
        {
          type: 'video',
          content: '/videos/intro/weiqi-intro.mp4'
        },
        {
          type: 'text',
          content: '围棋的棋盘是由19条横线和19条竖线组成，形成361个交叉点。黑白双方轮流在交叉点上放置棋子。'
        },
        {
          type: 'board',
          content: '这是一个空的围棋棋盘，你可以看到横竖各19条线组成的网格。',
          boardState: {
            size: 19,
            stones: []
          }
        }
      ]
    },
    {
      id: 2,
      title: '气的概念',
      description: '学习围棋中"气"的基本概念',
      level: 1,
      completed: false,
      content: [
        {
          type: 'text',
          content: '在围棋中，"气"是一个非常重要的概念。每个棋子的相邻空点被称为这个棋子的"气"。'
        },
        {
          type: 'board',
          content: '这个黑子有4口气，分别在上、下、左、右四个方向。',
          boardState: {
            size: 19,
            stones: [{ x: 3, y: 3, color: 'black' }]
          }
        },
        {
          type: 'text',
          content: '当一个棋子或一组相连的棋子失去所有的气，它们就会被提走（吃掉）。'
        }
      ]
    }
  ])

  const currentLesson = computed(() => {
    if (currentLessonId.value === null) return null
    return lessons.value.find(lesson => lesson.id === currentLessonId.value) || null
  })

  const currentStep = computed(() => {
    if (!currentLesson.value) return null
    return currentLesson.value.content[currentStepIndex.value] || null
  })

  function setCurrentLesson(id: number) {
    currentLessonId.value = id
    currentStepIndex.value = 0
  }

  function nextStep() {
    if (!currentLesson.value) return
    if (currentStepIndex.value < currentLesson.value.content.length - 1) {
      currentStepIndex.value++
      return true
    }
    return false
  }

  function prevStep() {
    if (currentStepIndex.value > 0) {
      currentStepIndex.value--
      return true
    }
    return false
  }

  function completeLesson(id: number) {
    const lesson = lessons.value.find(l => l.id === id)
    if (lesson) {
      lesson.completed = true
    }
  }

  return {
    lessons,
    currentLessonId,
    currentStepIndex,
    currentLesson,
    currentStep,
    setCurrentLesson,
    nextStep,
    prevStep,
    completeLesson
  }
})