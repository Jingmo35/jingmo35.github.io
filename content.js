/* =========================================================================
 *  个人主页内容数据  —  以后改文案 / 加项目，基本只动这一个文件
 *  每一项都有 zh（中文）和 en（英文）两套，切换语言时自动取对应值
 * ========================================================================= */

const CONTENT = {
  /* ---------- 基本信息 / Hero 区 ---------- */
  profile: {
    name:      { zh: "马靖怡",       en: "Jingyi Ma" },
    tagline:   { zh: "Agent 开发 / 算法 · 全栈 Vibe Coding · 重前端与审美",
                 en: "Agent Dev / Algorithms · Full-stack Vibe Coding · Frontend & Aesthetics" },
    // 头像：把图片放到 assets/ 目录，然后改成 "assets/avatar.jpg"；留空则显示首字母圆形占位
    avatar:    "assets/avatar.png",
    // 一句话自我介绍，显示在 Hero 下方
    intro:     { zh: "专注 Agent 开发与算法，也做全栈 Vibe Coding —— 既能写代码，也讲究前端体验与审美，还是一名摄影师。",
                 en: "Focused on agent development & algorithms, and a full-stack vibe coder who cares about frontend experience and aesthetics — also a photographer." },
    // Hero 区的两个按钮链接（锚点或外链）
    resumeUrl: "",   // 留空则隐藏「下载简历」按钮；放 PDF 路径如 "assets/resume.pdf"
  },

  /* ---------- 关于我 ---------- */
  about: {
    paragraphs: {
      zh: [
        "求职方向：Agent 开发 / 算法。同时我是一名全栈 Vibe Coder，能独立把产品从设计做到上线，尤其注重前端体验与视觉审美。",
        "我也是一名摄影师，有自己的审美追求 —— 这份对画面和细节的敏感，也融进了我做产品的方式。",
        "我喜欢把想法快速做成可用的产品，享受从 0 到 1 的过程，也乐于和有意思的人一起协作与链接。",
      ],
      en: [
        "Target roles: agent development / algorithms. I'm also a full-stack vibe coder who can take a product from design all the way to launch, with a strong focus on frontend experience and visual aesthetics.",
        "I'm a photographer too, with my own aesthetic sensibility — that eye for composition and detail flows into the way I build products.",
        "I love turning ideas into usable products, enjoy the 0→1 journey, and thrive on collaborating and connecting with interesting people.",
      ],
    },
  },

  /* ---------- 技能标签 ---------- */
  // 直接增删字符串即可
  skills: [
    "Python", "MATLAB", "React", "FastAPI",
    "优化算法 / 建模仿真", "Unity", "Blender", "Git",
    "LLM / Agent", "学术写作",
  ],

  /* ---------- 项目展示 ---------- */
  // 每个项目一个对象；没有的字段留空字符串 ""，会自动隐藏对应按钮/标签
  projects: [
    {
      title:   { zh: "LearnFlow · AI 学习智能体", en: "LearnFlow · AI Learning Agent" },
      desc:    { zh: "面向开发者的 AI 学习与效率平台：输入一个想学的主题（如「我想学 MCP」），自动聚合优质资源、抽取知识卡片、生成知识图谱与分阶段学习路径，并把要点转成可执行的任务计划。",
                 en: "An AI learning & productivity platform for developers: type a topic (e.g. \"I want to learn MCP\") and it auto-aggregates resources, extracts knowledge cards, builds a knowledge graph and staged learning paths, then turns insights into actionable task plans." },
      tags:    ["React 19", "Vite", "FastAPI", "LLM Agent", "SQLite"],
      github:  "https://github.com/Jingmo35/LearnFlow",
      demo:    "",   // 有在线演示链接就填这里
      image:   "assets/learnflow.jpg",
      badge:   { zh: "黑客松二等奖", en: "Hackathon 2nd Prize" },
    },
    {
      title:   { zh: "漫时光 Momentime · AI 人生放映厅", en: "Momentime · AI Life Screening Room" },
      desc:    { zh: "上传照片 / 日记 / 语音，VLM 自动解析人物、场景与情绪，沉淀为个人记忆档案；再由多智能体工作流一键生成漫画日记与「爽文短剧」，自动配音配乐，适配抖音一键发布。",
                 en: "Upload photos / diaries / voice, and a VLM parses people, scenes and emotions into a personal memory archive; a multi-agent workflow then turns them into comic diaries and short dramatized videos with auto voiceover & music, ready to publish on Douyin." },
      tags:    ["FastAPI", "VLM", "LLM Agent", "文生图 / 视频", "阿里云百炼", "PostgreSQL"],
      github:  "https://github.com/Jingmo35/Momentime",
      demo:    "",   // 可填路演 / 漫剧生成展示视频链接
      image:   "assets/momentime.jpg",
      badge:   { zh: "创变者计划 · 三等奖", en: "Creator Program · 3rd Prize" },
    },
    {
      title:   { zh: "声迹 SoundTrace · 听觉解压小游戏", en: "SoundTrace · Audio Memory Game" },
      desc:    { zh: "以厨房真实音效为核心的「听觉记忆 × 解压」小游戏：8 秒记住声音，蒙眼在多轨混音里仅凭听觉点击 / 陀螺仪倾斜辨别厨具，最后由 AI 生成专属称号与治愈便签。",
                 en: "A kitchen-sound memory & relaxation game: memorize sounds in 8s, then identify kitchenware by ear alone in a multi-track mix (tap or tilt), with AI-generated titles & soothing notes." },
      tags:    ["HTML5 Canvas", "Web Audio", "陀螺仪体感", "AI 结算"],
      github:  "https://github.com/Jingmo35/SoundTrace",
      demo:    "",   // 在线试玩链接（演示服务器，不稳定，暂不放主页）
      image:   "assets/soundtrace.jpg",
      badge:   { zh: "创变者计划 · 二等奖", en: "Creator Program · 2nd Prize" },
    },
    {
      title:   { zh: "脸控人生模拟器", en: "Face Control Life" },
      desc:    { zh: "基于摄像头人脸姿态识别的搞笑互动小游戏：用头部摆动控制 5 个荒诞关卡，决定座驾、房子、资产、生活与精神，最终生成可分享的「人生结果卡」。一人 solo · 十小时通宵开发。",
                 en: "A camera face-controlled mini-game: tilt your head through 5 absurd levels deciding your car, house, wealth, life and spirit, ending in a shareable \"life result card.\" Built solo in 10 hours." },
      tags:    ["MediaPipe", "HTML5 Canvas", "JavaScript", "摄像头脸控"],
      github:  "https://github.com/Jingmo35/FaceControlLife",
      demo:    "https://jingmo35.github.io/FaceControlLife/",   // 启用 GitHub Pages 后生效
      image:   "assets/facecontrol.jpg",
      badge:   { zh: "一人 solo · 10h", en: "Solo · 10h" },
    },
  ],

  /* ---------- 黑客松 / 获奖 / 经历 ---------- */
  achievements: [
    {
      date:  { zh: "2026.5", en: "May 2026" },
      title: { zh: "2026 抖音 AI 创变者计划 · 东莞站视觉搜索赛道 · 三等奖", en: "2026 Douyin AI Creator Program (Dongguan) · Visual Search Track · 3rd Prize" },
      desc:  { zh: "带来漫时光 Momentime —— 把照片/日记一键生成 AI 漫画日记与「爽文短剧」的应用。",
               en: "Built Momentime — an app turning photos & diaries into AI comic diaries and short dramatized videos." },
    },
    {
      date:  { zh: "2026.5", en: "May 2026" },
      title: { zh: "抖音 AI 创变者计划 · 中山大学深圳站互动空间赛道 · 二等奖", en: "Douyin AI Creator Program (SYSU Shenzhen) · Interactive Space Track · 2nd Prize" },
      desc:  { zh: "带来声迹 SoundTrace —— 用厨房音效做听觉记忆挑战的 Web 解压小游戏。",
               en: "Built SoundTrace — a web audio-memory relaxation game built around kitchen sounds." },
    },
    {
      date:  { zh: "2025", en: "2025" },
      title: { zh: "Agent Builder Hackathon 深圳站 · 二等奖", en: "Agent Builder Hackathon (Shenzhen) · 2nd Prize" },
      desc:  { zh: "带队/参与打造 LearnFlow —— 一个 AI 学习智能体，在比赛中获得二等奖。",
               en: "Built LearnFlow, an AI learning agent, and won 2nd Prize at the hackathon." },
    },
    {
      date:  { zh: "2023.8", en: "Aug 2023" },
      title: { zh: "全国大学生电子商务「创新、创意及创业」挑战赛 · 国家一等奖 / 省特等奖", en: "National E-commerce \"Innovation, Creativity & Entrepreneurship\" Challenge · National 1st Prize / Provincial Grand Prize" },
      desc:  { zh: "以一带一路 VR 学习平台项目参赛，获国家级最高奖项。",
               en: "Competed with the Belt & Road VR learning platform and took the top national award." },
    },
    {
      date:  { zh: "2023.8", en: "Aug 2023" },
      title: { zh: "全国大学生数学统计建模大赛 · 省级三等奖", en: "National Statistical Modeling Contest · Provincial 3rd Prize" },
      desc:  { zh: "雄商铁路沿线城市经济影响研究，结合空间计量经济学与 GIS，负责数据处理与论文主体。",
               en: "Economic-impact study of the Xiongshang Railway corridor using spatial econometrics & GIS — led data processing and the main paper." },
    },
  ],

  /* ---------- 联系方式 ---------- */
  // value 留空的条目会自动隐藏
  contact: {
    email:    "majingyi0305@qq.com",
    github:   "https://github.com/Jingmo35",
    linkedin: "",   // 例: "https://www.linkedin.com/in/xxx"
    wechat:   "",   // 微信号，纯文本
    other:    { label: "", url: "" },  // 任意其他链接
  },
};

/* ---------- 界面固定文案（导航、按钮等，无需改） ---------- */
const UI = {
  nav: {
    about:        { zh: "关于",     en: "About" },
    skills:       { zh: "技能",     en: "Skills" },
    projects:     { zh: "项目",     en: "Projects" },
    achievements: { zh: "经历",     en: "Experience" },
    contact:      { zh: "联系",     en: "Contact" },
  },
  hero: {
    cta1:   { zh: "查看项目",   en: "View Projects" },
    resume: { zh: "下载简历",   en: "Resume" },
  },
  sections: {
    about:        { zh: "关于我",         en: "About Me" },
    skills:       { zh: "技能",           en: "Skills" },
    projects:     { zh: "项目",           en: "Projects" },
    achievements: { zh: "黑客松 & 经历",  en: "Hackathons & Experience" },
    contact:      { zh: "联系我",         en: "Get in Touch" },
  },
  projectBtns: {
    code: { zh: "代码", en: "Code" },
    demo: { zh: "演示", en: "Demo" },
  },
  contactIntro: {
    zh: "想聊聊机会、合作，或者一起组队打黑客松？欢迎随时找我！",
    en: "Want to chat about opportunities, collaboration, or team up for a hackathon? Reach out anytime!",
  },
  footer: {
    zh: "用 ❤️ 手写，托管于 GitHub Pages",
    en: "Hand-coded with ❤️, hosted on GitHub Pages",
  },
};
