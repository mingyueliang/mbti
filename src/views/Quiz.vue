<template>
  <div class="min-h-screen px-6 pt-6 pb-8 flex flex-col">
    <div class="flex items-center justify-between mb-4">
      <button
        v-if="currentIndex > 0"
        class="text-gray-400 text-sm flex items-center gap-1"
        @click="prevQuestion"
      >
        ← 上一题
      </button>
      <span v-else class="w-16"></span>
      <span class="text-sm font-medium text-brand-500">
        {{ currentIndex + 1 }} / {{ total }}
      </span>
      <button class="text-gray-400 text-sm" @click="exitQuiz">退出</button>
    </div>

    <div class="w-full h-2 bg-gray-100 rounded-full overflow-hidden mb-10">
      <div
        class="h-full bg-brand-gradient rounded-full transition-all duration-500 ease-out"
        :style="{ width: progressPercent + '%' }"
      ></div>
    </div>

    <div v-if="loading" class="flex-1 flex flex-col items-center justify-center">
      <div class="w-16 h-16 rounded-full bg-brand-gradient flex items-center justify-center animate-spin">
        <div class="w-12 h-12 rounded-full bg-white"></div>
      </div>
      <p class="mt-6 text-gray-500">正在分析你的性格...</p>
    </div>

    <template v-else>
      <div class="text-2xl font-bold text-gray-800 leading-relaxed mb-6">
        {{ currentQuestion.text }}
      </div>

      <div class="space-y-3">
        <button
          v-for="(opt, idx) in currentQuestion.options"
          :key="idx"
          class="option-btn w-full text-left p-5 rounded-xl border-2 transition-all duration-200"
          :class="[
            selectedValue === opt.value
              ? 'border-brand-500 bg-brand-50'
              : 'border-gray-200 bg-white hover:border-brand-200',
          ]"
          @click="selectOption(opt.value)"
        >
          <div class="flex items-start gap-3">
            <span
              class="shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-sm font-semibold"
              :class="[
                selectedValue === opt.value
                  ? 'bg-brand-500 text-white'
                  : 'bg-gray-100 text-gray-400',
              ]"
            >
              {{ ['A', 'B'][idx] }}
            </span>
            <span class="text-gray-700 leading-relaxed pt-0.5">{{ opt.text }}</span>
          </div>
        </button>
      </div>

      <button
        v-if="selectedValue"
        class="btn-primary mt-8 opacity-0 animate-fade-in"
        :class="{ 'opacity-100': selectedValue }"
        @click="nextQuestion"
      >
        {{ isLast ? '查看结果' : '下一题' }}
      </button>
    </template>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { showConfirmDialog } from 'vant'
import { questions } from '@/data/questions'
import { calculateResult } from '@/utils/calculator'
import { saveProgress, loadProgress, clearProgress, saveResult } from '@/utils/storage'

const router = useRouter()
const total = questions.length
const currentIndex = ref(0)
const answers = ref({})
const selectedValue = ref(null)
const loading = ref(false)

const currentQuestion = computed(() => questions[currentIndex.value])
const isLast = computed(() => currentIndex.value >= total - 1)
const progressPercent = computed(() => ((currentIndex.value + 1) / total) * 100)

onMounted(() => {
  const saved = loadProgress()
  if (saved && saved.answers && Object.keys(saved.answers).length > 0) {
    answers.value = saved.answers
    currentIndex.value = Math.min(saved.currentIndex || 0, total - 1)
    const savedAnswer = answers.value[currentQuestion.value.id]
    selectedValue.value = savedAnswer || null
  }
})

watch([currentIndex, answers], () => {
  saveProgress(answers.value, currentIndex.value)
}, { deep: true })

const selectOption = (value) => {
  selectedValue.value = value
}

const prevQuestion = () => {
  if (currentIndex.value > 0) {
    currentIndex.value--
    const saved = answers.value[currentQuestion.value.id]
    selectedValue.value = saved || null
  }
}

const nextQuestion = () => {
  if (!selectedValue.value) return
  answers.value[currentQuestion.value.id] = selectedValue.value

  if (isLast.value) {
    finishQuiz()
    return
  }

  currentIndex.value++
  selectedValue.value = answers.value[currentQuestion.value.id] || null
}

const finishQuiz = () => {
  loading.value = true
  setTimeout(() => {
    const result = calculateResult(answers.value)
    saveResult(result)
    clearProgress()
    router.replace({ path: '/result', query: { type: result.type } })
  }, 1500)
}

const exitQuiz = async () => {
  try {
    await showConfirmDialog({
      title: '确定退出吗？',
      message: '已答题目会自动保存，下次可继续。',
      confirmButtonText: '退出',
      cancelButtonText: '继续测试',
    })
    router.push('/')
  } catch {
    // cancelled
  }
}
</script>

<style>
@keyframes fade-in {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.animate-fade-in {
  animation: fade-in 0.3s ease-out;
}
.option-btn:active {
  transform: scale(0.98);
}
</style>
