export const questions = [
  {
    id: 1,
    text: '在社交聚会上，你通常：',
    dimension: 'EI',
    options: [
      { text: '和很多人交谈，越聊越起劲', value: 'E' },
      { text: '只和少数熟人深聊，很快想离开', value: 'I' },
    ],
  },
  {
    id: 2,
    text: '面对一个新项目，你更倾向：',
    dimension: 'JN',
    options: [
      { text: '关注具体细节和实际需求', value: 'S' },
      { text: '先构思整体框架和可能性', value: 'N' },
    ],
  },
  {
    id: 3,
    text: '做决定时，你更看重：',
    dimension: 'TF',
    options: [
      { text: '逻辑和客观标准', value: 'T' },
      { text: '感受和对他人的影响', value: 'F' },
    ],
  },
  {
    id: 4,
    text: '周末来临，你更喜欢：',
    dimension: 'JP',
    options: [
      { text: '提前计划好要做什么', value: 'J' },
      { text: '随性决定，看心情来', value: 'P' },
    ],
  },
  {
    id: 5,
    text: '遇到压力时，你通常：',
    dimension: 'EI',
    options: [
      { text: '找朋友倾诉，说出来就好受了', value: 'E' },
      { text: '自己消化，不想让别人担心', value: 'I' },
    ],
  },
  {
    id: 6,
    text: '读一本书或看一部电影，你更关注：',
    dimension: 'JN',
    options: [
      { text: '故事的细节和情节推进', value: 'S' },
      { text: '背后的寓意和象征意义', value: 'N' },
    ],
  },
  {
    id: 7,
    text: '朋友找你帮忙，你通常：',
    dimension: 'TF',
    options: [
      { text: '直接告诉他可行的方案', value: 'T' },
      { text: '先倾听感受，再提供支持', value: 'F' },
    ],
  },
  {
    id: 8,
    text: '你的工作/学习习惯是：',
    dimension: 'JP',
    options: [
      { text: '有条不紊，按计划完成', value: 'J' },
      { text: '灵感来了就爆发式工作', value: 'P' },
    ],
  },
  {
    id: 9,
    text: '在陌生环境中，你通常：',
    dimension: 'EI',
    options: [
      { text: '主动和别人搭话，快速融入', value: 'E' },
      { text: '先观察，等别人来搭话', value: 'I' },
    ],
  },
  {
    id: 10,
    text: '讨论一个话题时，你更习惯：',
    dimension: 'JN',
    options: [
      { text: '用具体例子和事实支撑观点', value: 'S' },
      { text: '用类比和抽象概念来说明', value: 'N' },
    ],
  },
  {
    id: 11,
    text: '团队里有人犯错，你会：',
    dimension: 'TF',
    options: [
      { text: '直接指出问题所在，尽快解决', value: 'T' },
      { text: '先照顾他的情绪，私下沟通', value: 'F' },
    ],
  },
  {
    id: 12,
    text: '旅行前你会：',
    dimension: 'JP',
    options: [
      { text: '详细规划行程，订好机票酒店', value: 'J' },
      { text: '大致定个方向，说走就走', value: 'P' },
    ],
  },
]

export const dimensionLabels = {
  E: '外向',
  I: '内向',
  S: '感觉',
  N: '直觉',
  T: '思考',
  F: '情感',
  J: '判断',
  P: '感知',
}
