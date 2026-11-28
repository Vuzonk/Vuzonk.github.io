import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: 'VzkNotes',
  description: '个人整理的公务员考试学习笔记',

  themeConfig: {
    // 顶部导航
    nav: [
      { text: '首页', link: '/' },
      { text: '资料分析', link: '/ziliao/增长率' },
      { text: '言语理解', link: '/yanyu/中心理解' },
      { text: '判断推理', link: '/panduan/图形推理' },
      { text: '数量关系', link: '/shuliang/方程法' },
    ],

    // 侧边栏（按模块分组，链接对应 docs 下的 md 文件，不带 .md）
    sidebar: {
      '/ziliao/': [
        {
          text: '基础概念',
          items: [
            { text: '增长率', link: '/ziliao/增长率' },
            { text: '基期量', link: '/ziliao/基期量' },
            { text: '比重', link: '/ziliao/比重' },
          ],
        },
        {
          text: '速算技巧',
          collapsed: false,
          items: [
            { text: '截位直除', link: '/ziliao/截位直除' },
            { text: '特殊分数', link: '/ziliao/特殊分数' },
          ],
        },
      ],
      '/yanyu/': [
        {
          text: '言语理解',
          items: [
            { text: '中心理解', link: '/yanyu/中心理解' },
            { text: '逻辑填空', link: '/yanyu/逻辑填空' },
          ],
        },
      ],
      '/panduan/': [
        {
          text: '判断推理',
          items: [
            { text: '图形推理', link: '/panduan/图形推理' },
            { text: '逻辑判断', link: '/panduan/逻辑判断' },
          ],
        },
      ],
      '/shuliang/': [
        {
          text: '数量关系',
          items: [
            { text: '方程法', link: '/shuliang/方程法' },
          ],
        },
      ],
    },

    // 本地全文搜索（中文友好）
    search: {
      provider: 'local',
    },

    // 页面右上角 GitHub 图标
    socialLinks: [
      { icon: 'github', link: 'https://github.com/你的用户名' },
    ],

    // 上下页翻页、大纲自动生成（默认已开，可不动）
    outline: {
      label: '本页目录',
    },

    footer: {
      message: '个人学习笔记，仅供参考，禁止商用',
    },
  },
})
