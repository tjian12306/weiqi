<template>
  <div 
    class="stone absolute rounded-full shadow-md transition-all duration-200"
    :class="[
      color === 'black' ? 'bg-black' : 'bg-white', 
      isLastMove ? 'last-move' : '',
      isHighlighted ? 'highlighted' : ''
    ]"
    :style="{
      width: `${size}px`,
      height: `${size}px`,
      left: `${x}px`,
      top: `${y}px`,
      transform: `translate(-50%, -50%) ${isAnimated ? 'scale(1.1)' : 'scale(1)'}`
    }"
  >
    <div 
      v-if="isLastMove" 
      class="last-move-marker"
    ></div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';

const props = defineProps<{
  color: 'black' | 'white';
  x: number;
  y: number;
  size: number;
  isLastMove?: boolean;
  isHighlighted?: boolean;
}>();

const isAnimated = ref(false);

// 落子动画效果
onMounted(() => {
  isAnimated.value = true;
  setTimeout(() => {
    isAnimated.value = false;
  }, 300);
});
</script>

<style scoped>
.stone {
  box-sizing: border-box;
  z-index: 10;
}

.stone.bg-black {
  background: radial-gradient(circle at 30% 30%, #666, #000);
}

.stone.bg-white {
  background: radial-gradient(circle at 30% 30%, #fff, #ddd);
  border: 1px solid #ccc;
}

.stone.last-move {
  box-shadow: 0 0 0 2px rgba(255, 0, 0, 0.7);
}

.stone.highlighted {
  box-shadow: 0 0 10px 3px rgba(255, 215, 0, 0.8);
}

.last-move-marker {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 30%;
  height: 30%;
  border-radius: 50%;
  background-color: rgba(255, 0, 0, 0.7);
  transform: translate(-50%, -50%);
}
</style>