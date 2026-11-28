# 🎯 MBTI 性格测试 APP

一款基于 MBTI 理论的 12 题快速性格测试，涵盖 16 种人格类型，结果页包含雷达图、核心特质、优势、成长建议和适合职业。

---

## ✨ 功能亮点

- ⚡ **闪电测试**：12 道精选题目，3 分钟搞定
- 🎨 **精美设计**：16 种人格渐变主题色 + Emoji 头部
- 📊 **性格雷达图**：Chart.js 可视化八维度分布
- 💾 **断点续答**：自动保存进度，退出后可继续
- 📤 **分享图生成**：html2canvas 一键导出结果海报
- 📱 **跨平台**：Web + Android + iOS 三端

---

## 🚀 快速开始

### 环境要求

- Node.js >= 18
- npm / pnpm / yarn

### 安装与运行

```bash
# 1. 安装依赖
npm install

# 2. 启动开发服务器
npm run dev
# → http://localhost:5173

# 3. 构建生产版本
npm run build
# → 产物在 dist/ 目录
```

### 部署上线

```bash
# 方式一：Netlify（拖拽部署，推荐国内用户）
# 打开 https://app.netlify.com/drop 把 dist/ 拖进去

# 方式二：Vercel
npx vercel login
npx vercel --prod

# 方式三：GitHub Pages / Cloudflare Pages
# 绑定仓库，构建命令 npm run build，输出目录 dist
```

### 打包原生 APP

```bash
# 需要先装好 Android Studio / Xcode
npm run build
npx cap sync          # 同步 Web 资源到原生工程
npx cap open android  # 打开 Android Studio
npx cap open ios      # 打开 Xcode
```

---

## 📖 用户使用指南

### 1. 开始测试

打开首页 → 点击 **「开始测试」** 按钮，进入答题页。

### 2. 答题

- 顶部显示进度 **1 / 12** 和渐变进度条
- 每题两个选项（A / B），点击即选中
- 选中后点 **「下一题」** 继续
- 支持点击 **「← 上一题」** 修改已选答案
- 可随时点 **「退出」**，已答题目会自动保存

### 3. 查看结果

答完 12 题后自动进入分析动画（1.5 秒），然后展示你的人格结果：

- **顶部区域**：人格类型代码（如 ENFP）、人格名称（如竞选者）、tagline
- **维度标签**：四维度偏好（外向/内向、感觉/直觉、思考/情感、判断/感知）
- **性格雷达图**：八维度可视化分布，数值越高代表该维度倾向越强
- **核心特质**：人格最突出的几个性格特征
- **你的优势**：该人格的天然长处
- **成长建议**：可以改进的方向
- **适合职业**：匹配度高的职业方向

### 4. 分享结果

点击页面底部 **「📤 生成分享图」** 按钮 → 自动将结果渲染为图片 → 可保存或分享。

### 5. 重新测试

随时点击 **「🔄 重新测试」** 从头再来。

---

## 🏗️ 项目结构

```
mbti-quiz/
├── index.html                  # HTML 入口
├── package.json                # 依赖 & 脚本
├── vite.config.js              # Vite 配置
├── tailwind.config.js          # Tailwind 主题
├── capacitor.config.json       # Capacitor 配置
│
├── src/
│   ├── main.js                 # 应用入口
│   ├── App.vue                 # 根组件
│   ├── style.css               # 全局样式 + Tailwind
│   ├── router/index.js         # 路由配置
│   │
│   ├── data/
│   │   ├── questions.js        # 12 题 MBTI 题库
│   │   └── personalities.js    # 16 种人格数据
│   │
│   ├── utils/
│   │   ├── calculator.js       # 四维度计分引擎
│   │   └── storage.js          # localStorage 持久化
│   │
│   └── views/
│       ├── Home.vue            # 首页
│       ├── Quiz.vue            # 答题页
│       └── Result.vue          # 结果页
│
├── android/                    # Capacitor Android 工程
└── ios/                        # Capacitor iOS 工程
```

### 数据流

```
用户答题 → answers 对象 → calculator.calculateResult()
                         ↓
                    四维度投票
                    E/I S/N T/F J/P
                         ↓
                    拼接 4 字母人格码
                         ↓
                    personalities[type] → 结果页渲染
```

---

## 🧠 MBTI 计分原理

### 四维度八极

| 维度 | A 选项 | B 选项 |
|------|--------|--------|
| 能量来源 | **E** 外向 | **I** 内向 |
| 信息获取 | **S** 感觉 | **N** 直觉 |
| 决策方式 | **T** 思考 | **F** 情感 |
| 生活方式 | **J** 判断 | **P** 感知 |

### 计分逻辑

```
1. 每道题对应一个维度
   如第 1 题选 A → E 票 +1，选 B → I 票 +1
   
2. 12 题全部答完后，每个维度 3 票
   E > I → 外向偏好
   I > E → 内向偏好
   
3. 四个维度各取偏好字母，拼接为 4 字母人格码
   例：E + N + F + P → ENFP
```

### 16 种人格类型

| | 稳定 | 探索 |
|--|------|------|
| **NT 理性** | INTJ 建筑师 / ENTJ 指挥官 | INTP 逻辑学家 / ENTP 辩论家 |
| **NF 理想** | INFJ 提倡者 / ENFJ 主人公 | INFP 调停者 / ENFP 竞选者 |
| **SJ 传统** | ISTJ 物流师 / ESTJ 总经理 | ISFJ 守卫者 / ESFJ 执政官 |
| **SP 技巧** | ISTP 鉴赏家 / ESTP 企业家 | ISFP 探险家 / ESFP 表演者 |

---

## 🛠️ 技术栈

| 类别 | 技术 | 版本 |
|------|------|------|
| 框架 | Vue 3 | ^3.4 |
| 构建 | Vite | ^5.0 |
| 样式 | Tailwind CSS | ^3.4 |
| UI 组件 | Vant 4 | ^4.9 |
| 图表 | Chart.js | ^4.4 |
| 分享图 | html2canvas | ^1.4 |
| 路由 | Vue Router | ^4.2 |
| 原生打包 | Capacitor | ^6.0 |

---

## 📋 NPM 脚本

```bash
npm run dev          # 启动开发服务器 (http://localhost:5173)
npm run build        # 生产构建 → dist/
npm run preview      # 预览生产构建产物
npx cap sync         # 同步 Web 到原生工程
npx cap open android # 打开 Android Studio
npx cap open ios     # 打开 Xcode
```

---

## 🔧 自定义与扩展

### 修改题目

编辑 `src/data/questions.js`，每题包含：

```js
{
  id: 'q1',
  text: '问题文字',
  dimension: 'EI',   // 对应哪个维度：EI / SN / TF / JP
  options: [
    { value: 'A', text: '选项 A' },  // A → 维度正方向
    { value: 'B', text: '选项 B' },  // B → 维度反方向
  ],
}
```

### 修改人格文案

编辑 `src/data/personalities.js`，每种人格包含：

```js
{
  code: 'ENFP',
  name: '竞选者',
  emoji: '🎉',
  gradient: 'linear-gradient(135deg, #FF6B6B, #FF8E53)',
  color: '#FF6B6B',
  tagline: '热情洋溢...',
  traits: ['充满热情', '善于社交'],
  strengths: ['感染力强', '适应力好'],
  growth: ['保持专注', '接受不完美'],
  careers: ['心理咨询师', '创意总监'],
  radar: { E: 80, I: 20, S: 30, N: 70, T: 35, F: 65, J: 25, P: 75 },
}
```

### 增加题目数量

计分逻辑不依赖固定 12 题，只要保证四个维度**题目数量相等**即可。比如扩展到 24 题（每维度 6 题），改 `questions.js` 就行。

---

## 📄 License

MIT © 2025 MBTI Quiz

> 本应用仅供娱乐参考，不能作为专业心理评估依据。
