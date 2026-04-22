# 帝国时代2 数据统计平台

[![React](https://img.shields.io/badge/React-19.2.4-blue.svg)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-8.0.4-646CFF.svg)](https://vitejs.dev/)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

基于 React + Vite 构建的《帝国时代2：决定版》游戏数据统计平台，提供实时比赛数据分析、文明胜率统计、地图使用率排行等功能。

## ✨ 特性

- 🏆 **实时排行榜** - 展现顶尖玩家实力排行
- 🏛️ **文明统计** - 详细的文明胜率与选择率分析
- 🗺️ **地图数据** - 热门地图使用率及胜率统计
- 📊 **每日统计** - 追踪每日比赛数据变化
- 🎯 **玩家查询** - 快速查询玩家战绩与历史
- 🏅 **锦标赛追踪** - 重大赛事结果追踪
- 🌍 **多语言支持** - 中文 / 英文界面切换
- 📱 **响应式设计** - 完美适配桌面与移动设备
- ⚡ **高性能** - 使用 React Router 懒加载优化首屏加载

## 📊 数据概览

- 📈 数据库总比赛数：32,979,710+
- 👥 活跃玩家数：417,903+
- 🏆 平均胜率：51.62%

## 🚀 快速开始

### 环境要求

- Node.js 18.x 或更高版本
- npm 或 yarn 或 pnpm

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

访问 [http://localhost:5173](http://localhost:5173) 查看应用。

### 构建生产版本

```bash
npm run build
```

构建产物将输出到 `dist/` 目录。

### 预览生产构建

```bash
npm run preview
```

## 📁 项目结构

```
aoe2-react/
├── public/                 # 静态资源
├── src/
│   ├── components/         # 可复用组件
│   │   ├── BackToTop.jsx
│   │   ├── Footer.jsx
│   │   ├── LanguageSwitcher.jsx
│   │   └── Navbar.jsx
│   ├── contexts/          # React Context
│   │   └── LanguageContext.jsx
│   ├── i18n/             # 国际化文件
│   │   ├── en-US.js
│   │   ├── zh-CN.js
│   │   └── index.js
│   ├── pages/            # 页面组件
│   │   ├── Home.jsx
│   │   ├── Leaderboard.jsx
│   │   ├── Player.jsx
│   │   ├── CivStats.jsx
│   │   ├── Maps.jsx
│   │   ├── DailyStats.jsx
│   │   ├── Tournaments.jsx
│   │   ├── Api.jsx
│   │   ├── Faq.jsx
│   │   └── Updates.jsx
│   ├── assets/           # 图片资源
│   ├── App.jsx           # 主应用组件
│   ├── main.jsx          # 应用入口
│   └── *.css             # 样式文件
├── index.html
├── vite.config.js
├── eslint.config.js
└── package.json
```

## 🛠️ 技术栈

### 核心框架

- **React 19.2.4** - 用户界面库
- **Vite 8.0.4** - 下一代前端构建工具
- **React Router 7.14.0** - 路由管理

### 开发工具

- **ESLint 9.39.4** - 代码质量检查
- **@vitejs/plugin-react 6.0.1** - React 插件
- **@vitejs/plugin-legacy 8.0.1** - 浏览器兼容性支持
- **Terser 5.46.1** - 代码压缩与优化

### 性能优化

- ✅ 路由级代码分割（Lazy Loading）
- ✅ Suspense 加载状态管理
- ✅ 构建产物压缩
- ✅ 浏览器缓存优化

## 🌐 页面路由

| 路径 | 页面 | 描述 |
|------|------|------|
| `/` | 首页 | 数据概览与核心统计 |
| `/leaderboard` | 排行榜 | 玩家实力排行 |
| `/player` | 玩家查询 | 玩家战绩查询 |
| `/civ-stats` | 文明统计 | 文明胜率与选择率 |
| `/maps` | 地图统计 | 地图使用率排行 |
| `/daily-stats` | 每日统计 | 每日比赛数据 |
| `/tournaments` | 锦标赛 | 赛事结果追踪 |
| `/api` | API 文档 | 数据接口说明 |
| `/faq` | 常见问题 | 使用帮助 |
| `/updates` | 更新日志 | 版本更新记录 |

## 🎨 功能截图

### 首页概览
- 展示当前 Patch 比赛数
- 数据库总比赛数统计
- 活跃玩家数量
- 平均胜率分析

### 文明统计
- Top 10 文明胜率排行
- 文明选择率分析
- 详细比赛数据展示

### 地图统计
- 阿拉伯地图使用率：49.09%
- 竞技场地图使用率：17.26%
- 其他热门地图数据

## 🔧 配置说明

### ESLint 配置

项目使用 ESLint 进行代码质量检查，配置文件为 `eslint.config.js`。

```bash
# 运行代码检查
npm run lint
```

### Vite 配置

Vite 配置文件为 `vite.config.js`，支持：
- React 插件
- 代码分割
- 构建优化
- Legacy 浏览器支持

### 浏览器支持

- **生产环境**：>0.2%, not dead, not op_mini all
- **开发环境**：最新版本的 Chrome、Firefox、Safari

## 📝 开发指南

### 添加新页面

1. 在 `src/pages/` 创建新页面组件
2. 在 `src/App.jsx` 中添加路由
3. 在 `src/i18n/` 中添加多语言文本

### 添加新语言

1. 在 `src/i18n/` 创建新的语言文件（如 `ja-JP.js`）
2. 在 `src/i18n/index.js` 中注册语言
3. 使用 `useLanguage()` hook 进行切换

### 样式定制

全局样式在 `src/index.css` 和 `src/App.css` 中，页面特定样式在各页面对应的 CSS 文件中。

## 🤝 贡献指南

欢迎提交 Issue 和 Pull Request！

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 详见 [LICENSE](LICENSE) 文件

## 🙏 致谢

- [React](https://reactjs.org/) - 用户界面库
- [Vite](https://vitejs.dev/) - 构建工具
- [Age of Empires II](https://www.ageofempires.com/games/age-of-empires-ii/) - 游戏数据来源

## 📮 联系方式

- 项目地址：[https://github.com/haidong92zhu/aoe2](https://github.com/haidong92zhu/aoe2)
- 问题反馈：[Issues](https://github.com/haidong92zhu/aoe2/issues)

---

⚔️ **帝国时代2 数据统计平台** - 让数据说话，助你制霸战场！
