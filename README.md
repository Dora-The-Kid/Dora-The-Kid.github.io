# 薏仁汤 / Yi Ren Soup

用 Astro 构建的双语静态个人站。中文首页在 `/`，英文首页在 `/en/`。

## 本地开发

需要 Node.js 22.23.4 或更新版本，以及 npm 9.6.5 或更新版本。

```sh
npm ci
npm run dev
```

`npm run check` 检查类型和 Astro 模板。`npm run build` 将静态站点输出到 `dist/`。

## 内容维护

中文文章放在 `src/content/articles/zh/`，英文文章放在 `src/content/articles/en/`。同一篇文章的双语版本使用相同的文件名。例如 `softmax-temperature.md` 会生成 `/articles/softmax-temperature/` 和 `/en/articles/softmax-temperature/`。需要在正文中嵌入组件时可使用 `.mdx`。

文章的 YAML 元数据包括 `title`、`description`、`date`、`category`、`tags` 和 `minutes`。`demo: true` 会将内容标记为示例，并从 RSS 排除。首页的文章列表和索引由这些内容生成，文章目录由正文的二级标题生成。

### 随想

每条随想保存为一个 Markdown 文件。中文放在 `src/content/notes/zh/`，英文放在 `src/content/notes/en/`。正文直接写在文件中。可在顶部的 YAML 元数据中填写 `date`，例如 `date: 2026-11-23`。有日期的条目从新到旧显示，无日期的条目按文件名排列在后面。

示例随想带有 `demo: true`。某个语言版本添加第一条正式随想后，该语言首页会改为展示正式随想。

## 发布

主分支 `main` 维护 Astro 源码。用以下命令生成包含正式域名的静态站点。

```sh
SITE_URL=https://dora-the-kid.github.io npm run build
```

GitHub Pages 从 `gh-pages` 的根目录发布。每次发布以新 `dist/` 替换该分支上的静态内容，并添加 `.nojekyll`，让 GitHub Pages 也能发布 `_astro/` 中的资源。

Cloudflare Pages 从 `main` 上的 `journal/` 发布。更新源码时，将 `journal/` 同步为本次 `dist/` 的静态输出，再提交到 `main`。
