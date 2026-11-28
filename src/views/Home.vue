<template>
  <div class="min-h-screen flex flex-col items-center justify-start pt-8 pb-12 px-6">
    <div class="w-full max-w-sm">
      <div class="text-center mb-2">
        <div class="inline-block text-5xl mb-4">🔮</div>
        <h1 class="text-2xl font-bold bg-brand-gradient bg-clip-text text-transparent">
          MBTI 性格测试
        </h1>
        <p class="text-gray-400 text-sm mt-2">发现一个更有趣的自己</p>
      </div>

      <div class="card mt-8 p-6">
        <div class="rounded-xl bg-brand-gradient p-6 text-white text-center">
          <div class="text-sm opacity-90">已有</div>
          <div class="text-3xl font-bold my-1">{{ participantCount }}</div>
          <div class="text-sm opacity-90">人完成测试</div>
        </div>

        <div class="mt-6 space-y-2 text-sm text-gray-500">
          <div class="flex items-center gap-2">
            <span class="text-brand-500">✓</span> 只需 12 道题，约 3 分钟
          </div>
          <div class="flex items-center gap-2">
            <span class="text-brand-500">✓</span> 基于 MBTI 16 型人格理论
          </div>
          <div class="flex items-center gap-2">
            <span class="text-brand-500">✓</span> 结果可保存分享
          </div>
        </div>
      </div>

      <div class="mt-8 space-y-3">
        <button class="btn-primary" @click="startQuiz">开始测试</button>
        <button v-if="hasProgress" class="btn-secondary" @click="continueQuiz">
          继续上次测试
        </button>
      </div>

      <div class="mt-10 text-center text-xs text-gray-400 leading-relaxed">
        <p>本测试结果仅供娱乐参考</p>
        <p>不构成任何专业诊断</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { loadProgress } from '@/utils/storage'

const router = useRouter()
const participantCount = ref('128,563')
const hasProgress = ref(false)

onMounted(() => {
  const progress = loadProgress()
  hasProgress.value = !!progress
})

const startQuiz = () => {
  localStorage.removeItem('mbti_quiz_progress')
  router.push('/quiz')
}

const continueQuiz = () => {
  router.push('/quiz')
}
</script>
