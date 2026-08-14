# Robotics Portfolio

机器人全栈工程师个人作品集，基于 React 与 Vite 构建。

网站内容包括 RoboMaster 机器人电控系统、CleanBot 双全智能扫地机器人、智能垃圾分类装置，以及嵌入式、运动控制、ROS 2 与空间智能相关能力。

## 本地运行

环境要求：Node.js 20+、pnpm。

```powershell
pnpm install
pnpm dev
```

默认开发地址由 Vite 输出，也可以指定端口：

```powershell
pnpm dev --host 0.0.0.0 --port 4174
```

## 生产构建

```powershell
pnpm build
pnpm preview
```

生产文件输出至 `dist/`。

## Cloudflare Pages

在 Cloudflare Pages 中连接 GitHub 仓库并使用以下配置：

- Framework preset：`Vite`
- Build command：`pnpm build`
- Build output directory：`dist`
- Node.js version：`20`

当前为单页作品集，不需要额外的服务端环境变量。

## 项目结构

```text
public/assets/  网站图片、视频、原理图预览与系统架构图
src/App.jsx     页面内容和交互
src/styles.css  基础视觉与响应式样式
src/overrides.css 项目详情页样式
```

## 素材说明

仓库只包含网站运行所需的公开素材，不包含原始项目源码、完整工程归档或个人资料工作区。
