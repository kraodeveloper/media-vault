# MediaVault

一个现代化的个人多媒体管理系统，支持电影与图片的集中展示与管理。前端设计风格参考 Apple TV 的沉浸感、小红书的瀑布流卡片，极简深色主题，注重视觉质感。

## 截图预览

### 首页
![首页](imgs/home.png)

### 电影库
![电影库](imgs/movies.png)

### 图片库
![图片库](imgs/photos.png)

## 功能

- **首页** — Hero 大图轮播（随机精选）、电影横向滚动货架、图片网格预览
- **电影页** — 标签筛选、关键词搜索、卡片网格、hover 信息展示
- **图片页** — 瀑布流 Masonry 布局、标签/地点筛选
- **预览 Modal** — 全屏沉浸预览，电影显示封面+评分+导演，图片显示原图+地点+尺寸
- **流畅动画** — Framer Motion 驱动的页面切换与卡片交互

## 技术栈

| 层次 | 技术 |
|------|------|
| 前端框架 | React 18 + TypeScript |
| 构建工具 | Vite 5 |
| 样式 | Tailwind CSS v3 |
| 动画 | Framer Motion |
| 路由 | React Router v6 |
| 瀑布流 | react-masonry-css |
| 图标 | lucide-react |
| 后端 | Go + Gin |
| 跨域 | gin-contrib/cors |

## 快速启动

### 前置要求

- Go 1.21+
- Node.js 18+

### 启动后端

```bash
cd backend
go run main.go
# 服务运行在 http://localhost:7878
```

### 启动前端

```bash
cd frontend
npm install
npm run dev
# 页面运行在 http://localhost:5173
```

## API 接口

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/api/movies` | 获取电影列表，支持 `?tag=` `?search=` |
| GET | `/api/photos` | 获取图片列表，支持 `?tag=` `?search=` |
| GET | `/api/featured` | 获取首页精选内容（随机） |
| GET | `/api/stats` | 获取资源统计数量 |

## 项目结构

```
MediaVault/
├── backend/
│   ├── main.go          # Gin 服务器 + mock 数据 + API 路由
│   └── go.mod
├── frontend/
│   ├── src/
│   │   ├── api/         # fetch 请求封装
│   │   ├── types/       # TypeScript 类型定义
│   │   ├── components/
│   │   │   ├── layout/  # Sidebar、Layout
│   │   │   ├── media/   # MovieCard、PhotoCard、MediaModal
│   │   │   └── home/    # HeroBanner、MovieRow
│   │   └── pages/       # Home、Movies、Photos
│   ├── tailwind.config.js
│   └── vite.config.ts
└── imgs/                # 截图预览
```

## 后续规划

- [ ] 接入真实文件系统扫描（本地硬盘 / NAS 挂载）
- [ ] 视频在线播放（HLS 流式传输）
- [ ] 在线图片裁剪 / 滤镜编辑
- [ ] FFmpeg 视频剪辑任务队列
- [ ] 电影元数据自动刮削（TMDb API）
- [ ] 图片 EXIF 信息提取与展示
- [ ] 用户认证与权限管理
