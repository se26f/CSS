# CSS 社区监控系统项目网页

这是 Community Surveillance System（CSS）Group 3 项目的响应式展示网页，基于 React、TypeScript 和 Vite 构建。

## 页面内容

- 系统概览与逻辑组件图
- 六组核心工作流切换
- 七步报警与事件处置流程
- 25 项需求的搜索、分类筛选和展开查看
- 实施前待确认事项与项目团队信息
- 桌面端、平板和手机端响应式布局

## 环境要求

- Node.js 20.19+（推荐 Node.js 20 LTS 或更高版本）
- npm 10+

## 本地运行

```bash
npm install
npm run dev
```

终端会显示本地预览地址，通常为 `http://localhost:5173`。

## 构建生产版本

```bash
npm run build
```

构建结果位于 `dist/`，可部署到静态网站托管服务。使用以下命令可本地检查生产构建：

```bash
npm run preview
```

## 上传到 GitHub

### 网页上传

1. 解压本源码包。
2. 在 GitHub 新建一个空仓库。
3. 将解压后的 **package.json、src、public、index.html 等全部内容** 上传到仓库根目录。
4. 不要上传 `node_modules/` 或 `dist/`；它们已通过 `.gitignore` 排除。

### 命令行上传

在解压后的项目根目录执行，并替换其中的 GitHub 用户名和仓库名：

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

## 项目结构

```text
.
├── public/               # 静态资源与站点图标
├── src/
│   ├── App.tsx           # 页面结构与交互
│   ├── SystemMap.tsx     # 首页逻辑系统图
│   ├── content.ts        # 需求、流程与团队内容
│   ├── index.css         # 视觉样式与响应式布局
│   └── main.tsx          # React 入口
├── index.html
├── package.json
├── package-lock.json
├── vite.config.ts
├── tailwind.config.js
└── tsconfig*.json
```

## GitHub Pages 提示

本项目是纯前端静态网站。如果仓库名为 `YOUR-REPOSITORY` 并计划部署到 `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/`，需要在 `vite.config.ts` 中设置：

```ts
export default defineConfig({
  base: '/YOUR-REPOSITORY/',
  plugins: [react()],
})
```

使用自定义域名或将站点部署在域名根目录时，不需要设置 `base`。
