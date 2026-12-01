import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: 'Jiong 的技术笔记',
  description: 'AI 工作流、工程实践与个人知识沉淀',
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '文章', link: '/posts/2026-dev-stack' }
    ],
    sidebar: [
      {
        text: '文章目录',
        items: [
          { text: '2026 个人开发者本机标配环境搭建', link: '/posts/2026-dev-stack' }
        ]
      }
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/zhangjiong88888-droid' }
    ]
  }
})
