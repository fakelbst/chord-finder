# 和弦助手

一个 Vite + React + TypeScript 的乐理学习 Web App，用于选择和弦并查看：

- 和弦组成音与音程功能说明
- 可点击播放的钢琴键盘映射
- 标准调弦吉他推荐指型
- 根音、和弦类型、低音/转位选择
- Cmaj7、F#m9、Bb7alt 等文本搜索

## 本地开发

```bash
pnpm install
pnpm dev
```

## 构建

```bash
pnpm build
```

构建产物在 `dist/`，可直接部署到 Cloudflare Pages。

## Cloudflare Pages

- Framework preset: `Vite`
- Build command: `pnpm build`
- Build output directory: `dist`
- Node.js version: `24` 或 Cloudflare 当前支持的最新 LTS
