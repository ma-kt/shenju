---
title: 深聚
emoji: 🟣
colorFrom: purple
colorTo: indigo
sdk: docker
app_port: 7860
pinned: false
---

# 深聚（Shenju）

一个自带社区、音乐、办公与教学模块的「个人站 + 客户端」一体化项目。单个 Node.js 进程即可启动，无外部数据库依赖（JSON 文件持久化），可部署到本机、Docker、Fly.io、Hugging Face Spaces。

## 功能模块

| 模块 | 入口 | 说明 |
| --- | --- | --- |
| 社区 | `/` `/mobile` `/desktop` | 按 UA 自动分流手机版/电脑版；账号、好友、私信、群组、频道、动态、钱包积分 |
| 音乐 | `/music` | 全仿酷狗播放器；搜索、歌词、MV、封面代理、卡拉 OK 作品、短链分享 |
| 办公 | `/office` | 深聚办公 Word，基于 SuperDoc 的 docx 新建/编辑/自动保存/重命名/删除/下载，按用户隔离文档 |
| 教学 | `/api/mini/*` | 班级小程序后端（学生/教师花名册、公告、通知、考勤等），逻辑集中在 `mini.js` |
| 开发者 | `/api/dev/*` | 低代码应用/页面/模块/组件/背景搭建，逻辑集中在 `dev.js` |
| 运维 | 系统管理后台 | 首个注册用户自动成为最高管理员，可管理用户、社区与系统日志 |

## 目录结构

```
shenju/
├── server.js          # HTTP 服务入口：路由、会话、钱包、音乐代理、办公、PWA、自动同步
├── mini.js            # 教学模块（/api/mini/*）业务逻辑
├── dev.js             # 低代码开发模块（/api/dev/*）业务逻辑
├── assets/            # 前端静态资源（由 /assets/* 原样下发）
│   ├── app.css        # 全局样式
│   ├── core.js        # 公共运行时（请求封装、状态、工具函数）
│   ├── app.js         # 页面装配
│   ├── mobile.js      # 手机版交互
│   ├── mobile-shell.js# 手机版外壳与导航
│   ├── desktop.js     # 电脑版交互
│   ├── desktop-shell.js # 电脑版外壳与侧边栏
│   ├── music.js       # 音乐模块前端
│   ├── mini-ui.js     # 教学模块前端
│   ├── regions.js     # 行政区划数据
│   ├── echarts.min.js # 图表库（vendored）
│   ├── icon.svg / icons/ # 图标与 PWA 图标
│   ├── fonts/         # Material Symbols 字体
│   └── office/        # 办公模块：office.css / office.js / superdoc-main.js / blank.docx
├── Dockerfile         # 生产镜像（node:22-slim，端口 7860）
├── fly.toml           # Fly.io 部署配置
├── deploy-hf.ps1      # Hugging Face Spaces 部署脚本（令牌由参数传入，不入库）
├── package.json       # 无运行时依赖，仅声明 node>=18 与 start 脚本
└── .gitignore / .dockerignore
```

## 快速开始

```bash
# 需要 Node.js 18+（推荐 22）
node server.js
```

默认监听 `http://localhost:5050`，首次访问会按 User-Agent 自动进入手机版或电脑版。首个注册的账号会自动获得最高管理员权限。

常用环境变量：

| 变量 | 默认值 | 作用 |
| --- | --- | --- |
| `PORT` | `5050` | 监听端口（容器内为 `7860`） |
| `PUBLIC_BASE` | 空 | 对外基地址，用于 PWA `start_url` 与跳转拼接 |
| `SHENJU_DB` | `data/db.json` | 数据库文件路径 |
| `SHENJU_APK` | `../../download/shenju.apk` | Android 安装包路径（`/download/shenju.apk` 下发） |
| `CORS_ORIGINS` | 空 | 额外允许的跨域来源，逗号分隔 |
| `B2_KEY_ID` / `B2_APP_KEY` / `B2_BUCKET` / `B2_BUCKET_ID` | 空 | Backblaze B2 云端持久化（录像归档 + 数据库备份），四项齐全才启用 |
| `B2_MAX_GB` | `8` | B2 存储上限（GB） |
| `GITHUB_SYNC_INTERVAL` | `60` | 从 GitHub 拉取更新的轮询间隔（秒），`0` 关闭 |
| `GITHUB_AUTO_RESTART` | 空 | 置 `1`/`true` 时，服务端文件变更后自动重启 |
| `GITHUB_SECRET` | 空 | Webhook 签名密钥，配置后启用 `/api/github/webhook` |
| `GITHUB_BRANCH` | 当前分支 | 自动同步的目标分支 |
| `KAM_KGDB_MODULE` | `better-sqlite3` | 音乐模块读取本地酷狗库所需的 sqlite 模块名（可选能力） |
| `KAM_KUGOU_DB` | `%APPDATA%/kugou/kugou-player.db` | 本地酷狗库路径（可选能力） |

## 部署

**Docker**

```bash
docker build -t shenju .
docker run -p 7860:7860 -v shenju_data:/app/data shenju
```

**Fly.io**：`fly.toml` 已声明 `shenju_data`、`shenju_recordings` 两个卷，直接 `fly deploy`。

**Hugging Face Spaces**：仓库根部的 `README.md` 头部元信息即 Space 配置（`sdk: docker`、`app_port: 7860`）。部署前请在 Space 设置中配置 B2 相关 Secrets。

## 数据与安全

- 业务数据默认写入 `data/db.json`，录像写入 `recordings/`，办公文档写入 `data/office/`；这些路径均已加入 `.gitignore` 与 `.dockerignore`，不会进入版本库或镜像。
- 密码使用 `scrypt` 派生并配合随机盐，会话通过 HttpOnly Cookie 承载。
- 部署脚本的账号与令牌一律通过参数或环境变量传入，请勿写入仓库文件或提交到 Git。
- 音乐模块对本地酷狗数据库的读取属于可选能力：未安装 `better-sqlite3` 或库文件不存在时会自动降级，不影响其他功能。

## 前端更新机制

服务端会为 `assets/` 下的核心脚本计算指纹并拼到引用 URL 上；通过 `/api/events`（SSE）把变更广播给在线客户端，配合 `/sw.js` 的 PWA 缓存策略实现热更新。若配置了 `GITHUB_SYNC_INTERVAL`，服务端还会定期 `git pull` 该仓库以自动获取新版本。