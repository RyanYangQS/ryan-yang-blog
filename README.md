# Ryan Yang - 个人博客网站

杨青松（Ryan Yang）的个人技术博客与作品集，展示10年企业应用研发经验、Web与Python全栈实践、AI辅助研发流程及项目交付能力。

## 🚀 功能特性

### 技术博客模块
- **文章管理**: 支持发布、编辑、删除技术文章
- **代码高亮**: 语法高亮、复制功能，渐入动画效果
- **分类功能**: 按技术栈分类，交互式标签
- **搜索功能**: 实时联想和高亮效果
- **评论系统**: 访客评论，互动动画
- **动态加载**: 滚动加载更多文章

### 个人技能展示模块
- **技能图表**: Chart.js 雷达图、柱状图可视化
- **技能分类**: 3D 翻转卡片效果
- **动态展示**: 鼠标悬停详细信息弹窗

### 简历模块
- **内容展示**: 个人信息、教育经历、工作经历
- **滚动动画**: 内容逐段渐入效果
- **简历下载**: 下载进度动画
- **时间轴**: 工作教育经历时间轴展示

### 炫酷交互效果
- **页面切换**: 平滑过渡动画
- **滚动视差**: 页面元素视差效果
- **鼠标悬停**: 独特悬停效果
- **加载动画**: 个性化加载动画
- **数据可视化**: 动态图表效果

## 🛠️ 技术栈

### 前端技术
- **React 18**: 现代前端框架
- **TypeScript**: 类型安全
- **Tailwind CSS**: 原子化CSS框架
- **Framer Motion**: 动画库
- **Chart.js**: 数据可视化
- **React Router**: 路由管理

### 开发工具
- **Create React App + CRACO**: 构建与Markdown加载配置
- **ESLint**: 代码规范
- **Prettier**: 代码格式化

### 其他技术
- **React Markdown**: Markdown渲染
- **Syntax Highlighter**: 代码高亮
- **Lucide React**: 图标库

## 📦 安装和运行

### 环境要求
- Node.js 18+
- npm 或 yarn

### 安装依赖
```bash
npm install
```

### 开发模式
```bash
npm start
```

### 构建生产版本
```bash
npm run build
```

### 代码检查
```bash
pnpm exec eslint src --ext .js,.ts,.tsx
```

## 🎨 设计特色

### 视觉设计
- **深色主题**: 专业的技术感
- **渐变色彩**: 现代视觉体验
- **毛玻璃效果**: 层次感设计
- **响应式布局**: 多设备适配

### 交互设计
- **微动画**: 提升用户体验
- **反馈机制**: 操作即时反馈
- **无障碍设计**: 键盘导航支持

### 性能优化
- **懒加载**: 图片和组件懒加载
- **代码分割**: 路由级别代码分割
- **缓存策略**: 静态资源缓存
- **压缩优化**: 资源压缩

## 📱 响应式设计

- **桌面端**: 完整功能展示
- **平板端**: 适配中等屏幕
- **移动端**: 触摸友好的交互

## 🔧 自定义配置

### 主题色彩
在 `tailwind.config.js` 中修改颜色配置：

```javascript
colors: {
  primary: {
    // 自定义主色调
  },
  dark: {
    // 自定义深色主题
  }
}
```

### 动画配置
在 `src/index.css` 中自定义动画：

```css
@keyframes customAnimation {
  /* 自定义动画 */
}
```

## 📄 项目结构

```
src/
├── components/          # 可复用组件
│   ├── Navbar.js       # 导航栏
│   ├── Footer.js       # 页脚
│   ├── HeroSection.js  # 英雄区域
│   └── ...
├── pages/              # 页面组件
│   ├── Home.js         # 首页
│   ├── Blog.js         # 博客列表
│   ├── BlogDetail.js   # 博客详情
│   ├── Skills.js       # 技能页面
│   └── Resume.js       # 简历页面
├── styles/             # 样式文件
├── utils/              # 工具函数
└── index.js            # 应用入口
```

## 🚀 部署

### Vercel 部署
1. 连接 GitHub 仓库
2. 自动构建和部署
3. 自定义域名配置

### Netlify 部署
1. 拖拽构建文件夹
2. 配置环境变量
3. 设置重定向规则

## 🤝 贡献指南

1. Fork 项目
2. 创建功能分支
3. 提交更改
4. 推送到分支
5. 创建 Pull Request

## 📄 许可证

MIT License - 详见 [LICENSE](LICENSE) 文件

## 📞 联系方式

- **邮箱**: 13067915779@163.com
- **GitHub**: [@RyanYangQS](https://github.com/RyanYangQS)
- **博客**: https://blog.yangqingsong.top/
- **StockLab**: https://stock.yangqingsong.top/

## 🙏 致谢

感谢所有开源项目的贡献者，特别是：
- React 团队
- Tailwind CSS 团队
- Framer Motion 团队
- Chart.js 团队

---

⭐ 如果这个项目对你有帮助，请给它一个星标！

## 个人内容维护

- `src/data/portfolio.js` 是个人介绍、职业经历、项目及技能展示的统一来源。
- 首页、技能页、简历页共用这份数据，顶部导航和页脚包含 StockLab 入口。
- `src/content/blog/` 保存技术文章；历史文章沿用原始日期，新实践单独成文。
- 最新简历位于 `public/downloads/yang-qing-song.pdf`，同名 Markdown 保存文本。旧下载地址保留兼容。
- Vercel 在 SPA 回退前先匹配静态文件，保证 PDF 与其他资源正常下载。
- 本地运行 `pnpm run build` 后，推送 `master` 触发既有 Vercel 自动部署。
