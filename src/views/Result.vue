<template>
  <div class="min-h-screen pb-10" :style="{ background: personality?.gradient || '#f8f9fc' }">
    <div id="share-card" class="bg-white mx-auto max-w-sm min-h-screen rounded-b-3xl pb-8">
      <div class="pt-10 px-6 pb-6 text-center rounded-b-3xl" :style="{ background: personality?.gradient }">
        <div class="text-6xl mb-3">{{ personality?.emoji }}</div>
        <div class="inline-block bg-white/20 backdrop-blur px-3 py-1 rounded-full text-white text-xs mb-3">
          你的 MBTI 类型
        </div>
        <h1 class="text-4xl font-bold text-white mb-1">{{ personality?.code }}</h1>
        <p class="text-white/90 text-lg font-medium">{{ personality?.name }}</p>
        <p class="text-white/80 text-sm mt-3">{{ personality?.tagline }}</p>
      </div>

      <div class="px-6 space-y-4 pt-6">
        <div class="p-5" style="background: transparent !important; box-shadow: none !important">
          <div class="flex flex-wrap justify-center gap-2 mb-4">
            <span
              v-for="dim in dimensionTags"
              :key="dim"
              class="px-3 py-1 rounded-full text-xs font-medium"
              :style="{ background: (personality?.color || '#6C5CE7') + '15', color: personality?.color || '#6C5CE7' }"
            >
              {{ dim }}
            </span>
          </div>
          <h3 class="text-sm font-bold text-gray-800 mb-3 flex items-center gap-2">
            <span class="text-lg">📊</span> 性格雷达图
          </h3>
          <div class="w-full aspect-square max-h-80 mx-auto">
            <canvas ref="radarChartRef"></canvas>
          </div>
        </div>

        <div class="card p-5">
          <h3 class="text-sm font-bold text-gray-800 mb-3 flex items-center gap-2">
            <span class="text-lg">✨</span> 核心特质
          </h3>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="trait in personality?.traits"
              :key="trait"
              class="px-3 py-1 rounded-full text-xs font-medium"
              :style="{ background: personality?.color + '15', color: personality?.color }"
            >
              {{ trait }}
            </span>
          </div>
        </div>

        <div class="card p-5">
          <h3 class="text-sm font-bold text-gray-800 mb-3 flex items-center gap-2">
            <span class="text-lg">💪</span> 你的优势
          </h3>
          <ul class="space-y-2 text-sm text-gray-600">
            <li v-for="s in personality?.strengths" :key="s" class="flex gap-2">
              <span class="text-brand-500 font-bold">+</span>
              <span>{{ s }}</span>
            </li>
          </ul>
        </div>

        <div class="card p-5">
          <h3 class="text-sm font-bold text-gray-800 mb-3 flex items-center gap-2">
            <span class="text-lg">🌱</span> 成长建议
          </h3>
          <ul class="space-y-2 text-sm text-gray-600">
            <li v-for="a in personality?.advice" :key="a" class="flex gap-2">
              <span class="text-mint-500 font-bold">→</span>
              <span>{{ a }}</span>
            </li>
          </ul>
        </div>

        <div class="card p-5">
          <h3 class="text-sm font-bold text-gray-800 mb-3 flex items-center gap-2">
            <span class="text-lg">💼</span> 适合职业
          </h3>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="career in personality?.careers"
              :key="career"
              class="px-3 py-1.5 rounded-lg bg-gray-50 text-gray-600 text-xs"
            >
              {{ career }}
            </span>
          </div>
        </div>

        <p class="text-center text-xs text-gray-400 pt-2">
          结果基于 MBTI 理论，仅供娱乐参考
        </p>
      </div>
    </div>

    <div class="max-w-sm mx-auto px-6 mt-6 space-y-3">
      <button class="btn-primary" @click="showShare = true">📤 生成分享图</button>
      <button class="btn-secondary" @click="retake">重新测试</button>
    </div>

    <van-popup v-model:show="showShare" position="bottom" round>
      <div class="p-5">
        <div ref="shareCardRef" class="rounded-2xl overflow-hidden mx-auto" style="width: 300px">
          <div class="p-6 text-center text-white" :style="{ background: personality?.gradient }">
            <div class="text-5xl mb-2">{{ personality?.emoji }}</div>
            <div class="text-3xl font-bold">{{ personality?.code }}</div>
            <p class="text-lg mt-1">{{ personality?.name }}</p>
            <p class="text-xs opacity-90 mt-2">{{ personality?.tagline }}</p>
          </div>
          <div class="bg-white p-4 text-center">
            <div class="text-xs text-gray-400">MBTI 性格测试</div>
            <div class="text-xs text-gray-300 mt-1">扫码测一测你是什么人格</div>
          </div>
        </div>
        <div class="flex gap-3 mt-5">
          <button class="btn-secondary flex-1" @click="showShare = false">取消</button>
          <button class="btn-primary flex-1" @click="saveImage">保存图片</button>
        </div>
      </div>
    </van-popup>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Chart, registerables } from 'chart.js'
import html2canvas from 'html2canvas'
import { showToast } from 'vant'
import { personalities } from '@/data/personalities'
import { dimensionLabels } from '@/data/questions'
import { loadResult } from '@/utils/storage'

Chart.register(...registerables)

const route = useRoute()
const router = useRouter()

const radarChartRef = ref(null)
const chartContainerRef = ref(null)
const shareCardRef = ref(null)
const showShare = ref(false)
let chartInstance = null

const personality = computed(() => {
  const savedType = route.query.type || loadResult()?.type
  return savedType ? personalities[savedType] : null
})

const dimensionTags = computed(() => {
  const type = personality.value?.code
  if (!type || type.length !== 4) return []
  return [
    dimensionLabels[type[0]],
    dimensionLabels[type[1]],
    dimensionLabels[type[2]],
    dimensionLabels[type[3]],
  ].filter(Boolean)
})

onMounted(() => {
  if (!personality.value) {
    router.replace('/')
    return
  }
  requestAnimationFrame(() => {
    renderRadar()
  })
})

const renderRadar = () => {
  const canvas = radarChartRef.value
  if (!canvas || !personality.value) return

  if (chartInstance) {
    chartInstance.destroy()
  }

  const radarColors = personality.value.color
  const gradient = canvas.getContext('2d').createRadialGradient(
    canvas.width / 2, canvas.height / 2, 10,
    canvas.width / 2, canvas.height / 2, canvas.width / 2
  )
  gradient.addColorStop(0, radarColors + 'aa')
  gradient.addColorStop(1, radarColors + '15')

  chartInstance = new Chart(canvas, {
    type: 'radar',
    data: {
      labels: ['外向', '感觉', '思考', '判断', '内向', '直觉', '情感', '感知'],
      datasets: [
        {
          label: personality.value.code,
          data: [
            personality.value.radar.E,
            personality.value.radar.S,
            personality.value.radar.T,
            personality.value.radar.J,
            personality.value.radar.I,
            personality.value.radar.N,
            personality.value.radar.F,
            personality.value.radar.P,
          ],
          backgroundColor: gradient,
          borderColor: radarColors,
          borderWidth: 2.5,
          borderJoinStyle: 'round',
          pointBackgroundColor: '#fff',
          pointBorderColor: radarColors,
          pointBorderWidth: 2.5,
          pointRadius: 5,
          pointHoverRadius: 7,
          pointStyle: 'circle',
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: { display: false },
        tooltip: { enabled: false },
      },
      scales: {
        r: {
          beginAtZero: true,
          max: 100,
          min: 0,
          ticks: {
            display: true,
            stepSize: 20,
            color: '#9ca3af',
            font: { size: 10, weight: '500' },
            backdropColor: 'transparent',
          },
          grid: {
            color: '#d1d5db',
            circular: true,
            lineWidth: 1.5,
          },
          angleLines: {
            color: '#d1d5db',
            lineWidth: 1,
          },
          pointLabels: {
            font: { size: 13, weight: '600', family: '-apple-system, BlinkMacSystemFont, sans-serif' },
            color: '#374151',
            padding: 12,
          },
        },
      },
      elements: {
        line: {
          tension: 0.1,
        },
      },
    },
  })
}

const retake = () => {
  localStorage.removeItem('mbti_quiz_progress')
  router.push('/quiz')
}

const saveImage = async () => {
  if (!shareCardRef.value) return
  try {
    const canvas = await html2canvas(shareCardRef.value, {
      backgroundColor: '#ffffff',
      scale: 2,
    })
    const link = document.createElement('a')
    link.download = `mbti-${personality.value?.code}.png`
    link.href = canvas.toDataURL('image/png')
    link.click()
    showToast({ type: 'success', message: '图片已保存' })
  } catch (e) {
    console.error(e)
    showToast({ type: 'fail', message: '保存失败，请长按图片保存' })
  }
}
</script>
