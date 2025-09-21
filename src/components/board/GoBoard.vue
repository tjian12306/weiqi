<template>
  <div 
    class="go-board bg-board border-2 border-board-border rounded-md shadow-lg"
    :style="{ aspectRatio: '1/1' }"
    @click="handleBoardClick"
  >
    <div class="relative w-full h-full">
      <!-- 棋盘网格 -->
      <div class="absolute inset-0 grid" :style="gridStyle">
        <template v-for="y in boardSize" :key="`row-${y}`">
          <template v-for="x in boardSize" :key="`${x}-${y}`">
            <div class="relative">
              <div class="absolute inset-0 flex items-center justify-center">
                <div class="absolute w-full h-0.5 bg-board-border"></div>
                <div class="absolute h-full w-0.5 bg-board-border"></div>
                <div v-if="isStarPoint(x, y)" class="w-2 h-2 rounded-full bg-board-border"></div>
              </div>
            </div>
          </template>
        </template>
      </div>
      
      <!-- 棋子 -->
      <Stone 
        v-for="stone in stones" 
        :key="`stone-${stone.x}-${stone.y}`"
        :color="stone.color"
        :x="getPixelPosition(stone.x)"
        :y="getPixelPosition(stone.y)"
        :size="stoneSize"
        :is-last-move="isLastMove(stone)"
        :is-highlighted="stone.highlight"
      />
      
      <!-- 提示点 -->
      <div 
        v-for="hint in hintPoints" 
        :key="`hint-${hint.x}-${hint.y}`"
        class="absolute transition-all duration-200 rounded-full bg-yellow-400 opacity-50 animate-pulse"
        :style="{
          left: `${getPixelPosition(hint.x)}px`,
          top: `${getPixelPosition(hint.y)}px`,
          width: `${stoneSize}px`,
          height: `${stoneSize}px`,
          transform: 'translate(-50%, -50%)'
        }"
      ></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch, onMounted } from 'vue';
import Stone from './Stone.vue';

interface Stone {
  x: number;
  y: number;
  color: 'black' | 'white';
  highlight?: boolean;
  id?: string;
}

interface BoardProps {
  size?: number;
  initialStones?: Stone[];
  nextMoves?: Stone[];
  interactive?: boolean;
  currentPlayer?: 'black' | 'white';
  mode?: 'play' | 'tutorial' | 'practice';
}

const props = withDefaults(defineProps<BoardProps>(), {
  size: 19,
  initialStones: () => [],
  nextMoves: () => [],
  interactive: false,
  currentPlayer: 'black',
  mode: 'play'
});

const emit = defineEmits<{
  (e: 'stone-placed', stone: Stone): void;
  (e: 'correct-move'): void;
  (e: 'wrong-move'): void;
  (e: 'capture', captured: Stone[]): void;
}>();

const boardSize = computed(() => props.size);
const stones = ref<Stone[]>([...props.initialStones]);
const hintPoints = ref<Stone[]>([]);
const currentPlayer = ref(props.currentPlayer);
const lastMove = ref<Stone | null>(null);
const boardElement = ref<HTMLElement | null>(null);
const boardWidth = ref(0);
const stoneSize = computed(() => boardWidth.value / (boardSize.value + 1) * 0.9);

// 监听棋盘尺寸变化
onMounted(() => {
  boardElement.value = document.querySelector('.go-board') as HTMLElement;
  updateBoardWidth();
  window.addEventListener('resize', updateBoardWidth);
});

const updateBoardWidth = () => {
  if (boardElement.value) {
    boardWidth.value = boardElement.value.clientWidth;
  }
};

// 计算棋盘网格样式
const gridStyle = computed(() => {
  return {
    gridTemplateColumns: `repeat(${boardSize.value}, 1fr)`,
    gridTemplateRows: `repeat(${boardSize.value}, 1fr)`
  };
});

// 判断是否为星位点
const isStarPoint = (x: number, y: number): boolean => {
  if (boardSize.value === 19) {
    // 19路棋盘的星位点
    return (
      (x === 4 && y === 4) ||
      (x === 4 && y === 10) ||
      (x === 4 && y === 16) ||
      (x === 10 && y === 4) ||
      (x === 10 && y === 10) ||
      (x === 10 && y === 16) ||
      (x === 16 && y === 4) ||
      (x === 16 && y === 10) ||
      (x === 16 && y === 16)
    );
  } else if (boardSize.value === 13) {
    // 13路棋盘的星位点
    return (
      (x === 4 && y === 4) ||
      (x === 4 && y === 10) ||
      (x === 7 && y === 7) ||
      (x === 10 && y === 4) ||
      (x === 10 && y === 10)
    );
  } else if (boardSize.value === 9) {
    // 9路棋盘的星位点
    return (
      (x === 3 && y === 3) ||
      (x === 3 && y === 7) ||
      (x === 5 && y === 5) ||
      (x === 7 && y === 3) ||
      (x === 7 && y === 7)
    );
  }
  return false;
};

// 计算棋子像素位置
const getPixelPosition = (coord: number) => {
  const cellSize = boardWidth.value / (boardSize.value + 1);
  return cellSize * coord;
};

// 判断是否为最后一手棋
const isLastMove = (stone: Stone) => {
  return lastMove.value && 
         lastMove.value.x === stone.x && 
         lastMove.value.y === stone.y;
};

// 处理棋盘点击
const handleBoardClick = (event: MouseEvent) => {
  if (!props.interactive) return;
  
  const boardRect = (event.currentTarget as HTMLElement).getBoundingClientRect();
  const cellSize = boardRect.width / (boardSize.value + 1);
  
  // 计算点击位置对应的棋盘坐标
  const x = Math.round((event.clientX - boardRect.left) / cellSize);
  const y = Math.round((event.clientY - boardRect.top) / cellSize);
  
  // 确保坐标在棋盘范围内
  if (x < 1 || x > boardSize.value || y < 1 || y > boardSize.value) return;
  
  // 检查该位置是否已有棋子
  if (stones.value.some(stone => stone.x === x && stone.y === y)) return;
  
  // 创建新棋子
  const newStone: Stone = {
    x,
    y,
    color: currentPlayer.value,
    id: `${x}-${y}-${Date.now()}`
  };
  
  // 检查是否是正确的下一步（教程或练习模式）
  const isCorrectMove = props.mode !== 'play' && 
    props.nextMoves.some(move => move.x === x && move.y === y);
  
  // 添加棋子
  stones.value.push(newStone);
  lastMove.value = newStone;
  
  // 检查是否有提子
  const capturedStones = checkCaptures(newStone);
  if (capturedStones.length > 0) {
    // 移除被提的棋子
    stones.value = stones.value.filter(stone => 
      !capturedStones.some(captured => captured.x === stone.x && captured.y === stone.y)
    );
    emit('capture', capturedStones);
  }
  
  // 检查自杀手（如果没有提子且自己没气）
  const selfGroup = getConnectedStones(newStone);
  const hasLiberties = checkGroupLiberties(selfGroup);
  if (!hasLiberties && capturedStones.length === 0) {
    // 自杀手，移除刚下的棋子
    stones.value = stones.value.filter(stone => stone.id !== newStone.id);
    return;
  }
  if (capturedStones.length > 0) {
    // 移除被吃掉的棋子
    stones.value = stones.value.filter(stone => 
      !capturedStones.some(captured => captured.x === stone.x && captured.y === stone.y)
    );
    
    // 发出吃子事件
    emit('capture', capturedStones);
  }
  
  // 发出事件
  emit('stone-placed', newStone);
  
  if (props.nextMoves.length > 0) {
    if (isCorrectMove) {
      emit('correct-move');
    } else {
      emit('wrong-move');
    }
  }
  
  // 切换当前玩家
  currentPlayer.value = currentPlayer.value === 'black' ? 'white' : 'black';
};

// 检查棋子气数
const checkLiberty = (x: number, y: number, color: 'black' | 'white', visited: Set<string> = new Set()): boolean => {
  const key = `${x}-${y}`;
  if (visited.has(key)) return false;
  visited.add(key);
  
  // 检查四周是否有空位
  const directions = [[-1, 0], [1, 0], [0, -1], [0, 1]];
  for (const [dx, dy] of directions) {
    const nx = x + dx;
    const ny = y + dy;
    
    // 超出棋盘范围
    if (nx < 1 || nx > boardSize.value || ny < 1 || ny > boardSize.value) continue;
    
    // 找到空位，有气
    const stoneAtPosition = stones.value.find(s => s.x === nx && s.y === ny);
    if (!stoneAtPosition) return true;
    
    // 同色棋子，递归检查
    if (stoneAtPosition.color === color) {
      if (checkLiberty(nx, ny, color, visited)) return true;
    }
  }
  
  return false;
};

// 获取一组相连的同色棋子
const getConnectedStones = (x: number, y: number, color: 'black' | 'white', group: Stone[] = [], visited: Set<string> = new Set()): Stone[] => {
  const key = `${x}-${y}`;
  if (visited.has(key)) return group;
  visited.add(key);
  
  const stone = stones.value.find(s => s.x === x && s.y === y);
  if (stone && stone.color === color) {
    group.push(stone);
    
    // 检查四个方向
    const directions = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    for (const [dx, dy] of directions) {
      const nx = x + dx;
      const ny = y + dy;
      
      // 超出棋盘范围
      if (nx < 1 || nx > boardSize.value || ny < 1 || ny > boardSize.value) continue;
      
      getConnectedStones(nx, ny, color, group, visited);
    }
  }
  
  return group;
};

// 检查是否有棋子被吃掉
const checkCaptures = (x: number, y: number, color: 'black' | 'white'): Stone[] => {
  const oppositeColor = color === 'black' ? 'white' : 'black';
  const capturedStones: Stone[] = [];
  
  // 检查四个方向
  const directions = [[-1, 0], [1, 0], [0, -1], [0, 1]];
  for (const [dx, dy] of directions) {
    const nx = x + dx;
    const ny = y + dy;
    
    // 超出棋盘范围
    if (nx < 1 || nx > boardSize.value || ny < 1 || ny > boardSize.value) continue;
    
    // 找到对方棋子
    const stoneAtPosition = stones.value.find(s => s.x === nx && s.y === ny);
    if (stoneAtPosition && stoneAtPosition.color === oppositeColor) {
      // 获取相连的棋子组
      const group = getConnectedStones(nx, ny, oppositeColor);
      
      // 检查这组棋子是否有气
      let hasLiberty = false;
      for (const stone of group) {
        if (checkLiberty(stone.x, stone.y, oppositeColor, new Set())) {
          hasLiberty = true;
          break;
        }
      }
      
      // 如果没有气，则被吃掉
      if (!hasLiberty) {
        capturedStones.push(...group);
      }
    }
  }
  
  return capturedStones;
};

// 显示提示
const showHint = () => {
  hintPoints.value = [...props.nextMoves];
  setTimeout(() => {
    hintPoints.value = [];
  }, 2000);
};

// 重置棋盘
const resetBoard = () => {
  stones.value = [...props.initialStones];
  currentPlayer.value = props.currentPlayer;
  lastMove.value = null;
  hintPoints.value = [];
};

// 导出方法供父组件使用
defineExpose({
  showHint,
  resetBoard
});
</script>

<style scoped>
.go-board {
  width: 100%;
  max-width: 600px;
  margin: 0 auto;
  box-sizing: border-box;
  position: relative;
}

@keyframes pulse {
  0% {
    transform: translate(-50%, -50%) scale(0.95);
    opacity: 0.7;
  }
  50% {
    transform: translate(-50%, -50%) scale(1.05);
    opacity: 0.5;
  }
  100% {
    transform: translate(-50%, -50%) scale(0.95);
    opacity: 0.7;
  }
}

.animate-pulse {
  animation: pulse 1.5s infinite;
}
</style>

// 重置棋盘
const resetBoard = () => {
  stones.value = [...props.initialStones];
  currentPlayer.value = props.currentPlayer;
};

// 监听初始棋子变化
watch(() => props.initialStones, (newStones) => {
  stones.value = [...newStones];
}, { deep: true });

// 导出方法供父组件调用
defineExpose({
  showHint,
  resetBoard
});
</script>

<style scoped>
.go-board {
  width: 100%;
  max-width: 600px;
}

.stone {
  width: 80%;
  height: 80%;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.highlight {
  box-shadow: 0 0 0 3px rgba(255, 215, 0, 0.7);
  animation: pulse 1.5s infinite;
}

@keyframes pulse {
  0% {
    box-shadow: 0 0 0 0 rgba(255, 215, 0, 0.7);
  }
  70% {
    box-shadow: 0 0 0 6px rgba(255, 215, 0, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(255, 215, 0, 0);
  }
}
</style>