# 拾简 · 简约风个人博客

一个纯静态的个人博客，使用原生 HTML、CSS、JavaScript 构建，无任何外部依赖，可直接托管在 GitHub Pages。

- 线上地址：https://zmfqq223.github.io/
- 仓库地址：https://github.com/zmfqq223/zmfqq223.github.io

## 特点

- 简约留白设计，暖纸底色 + 墨绿点缀
- 深色 / 浅色主题切换（跟随系统，可手动切换并记忆）
- 文章阅读进度条、代码块一键复制
- 归档页按标签筛选
- 响应式布局，手机 / 平板 / 桌面都好看
- RSS 订阅（`feed.xml`）
- 无追踪、无广告、无外部字体和脚本依赖

## 目录结构

```
.
├── index.html            # 首页
├── archive.html          # 归档
├── about.html            # 关于
├── 404.html              # 404 页面
├── feed.xml              # RSS 订阅
├── posts/
│   ├── slow-down.html
│   ├── minimal-digital-life.html
│   ├── less-is-more.html
│   └── blog-as-garden.html
├── assets/
│   ├── style.css         # 全部样式
│   ├── main.js           # 交互脚本
│   ├── favicon.svg
│   └── avatar.svg        # 头像加载失败时的占位图
├── .nojekyll             # 关闭 Jekyll 处理
└── README.md
```

## 如何修改

### 修改站点名称 / 作者

站名在 `index.html`、`archive.html`、`about.html` 和文章页的 `<title>`、页眉、页脚中；作者名已填入你的 GitHub 名称，可在这些文件中全局搜索修改。

### 写一篇新文章

1. 复制 `posts/slow-down.html`，重命名为 `posts/你的文件名.html`；
2. 修改标题、日期、标签和正文；
3. 在 `index.html` 和 `archive.html` 中添加对应条目；
4. 在 `feed.xml` 中添加一条 `<item>`；
5. 提交并推送到 GitHub，Pages 会自动更新。

### 修改主题色 / 字体

打开 `assets/style.css`，文件顶部的 `:root` 与 `html[data-theme="dark"]` 中集中定义了所有颜色、字体变量：

```css
:root {
  --bg: #faf9f6;       /* 背景 */
  --text: #1c1b19;     /* 正文 */
  --accent: #2f6b5e;   /* 强调色 */
  --font-serif: ...;   /* 标题与正文衬线字体 */
}
```

## 本地预览

直接双击 `index.html` 即可在浏览器中打开；或在本目录执行：

```bash
python -m http.server 8000
# 然后访问 http://localhost:8000
```

## 部署

本站通过 GitHub Pages 发布。推送到默认分支后，GitHub Pages 会自动构建并上线。
