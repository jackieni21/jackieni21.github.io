---
title: 你好，欢迎来到我的个人博客
published: 2026-12-23
description: 这是我使用 Astro + Fuwari 搭建在 GitHub Pages 上的第一篇博客文章。
image: ""
tags: [博客, Astro, Fuwari]
category: 随笔
draft: false
lang: zh_CN
---

你好，我是 **Jackie Ni**，欢迎来到我的个人博客！

这个博客基于 [Astro](https://astro.build/) 和 [Fuwari](https://github.com/saicaca/fuwari) 主题构建，并通过 GitHub Actions 自动部署到 GitHub Pages。

## 后续写作指南

以后想写新文章时，可以在项目根目录运行：

```bash
pnpm new-post my-new-post
```

它会在 `src/content/posts/` 目录下自动生成一篇带模板头的 Markdown 文件。编辑完成后推送到 GitHub：

```bash
git add .
git commit -m "docs: add new post"
git push
```

GitHub Actions 会自动完成构建并发布到线上。

## 个性化自定义提示

* **更换头像与封面**：把图片放到 `src/assets/images/`，并在 `src/config.ts` 中修改 `avatar` 与 `banner.src`。
* **调整主题色**：在 `src/config.ts` 修改 `themeColor.hue`（`0`–`360`），或直接在网页右上角调色板实时预览。
* **修改关于页面**：编辑 `src/content/spec/about.md`。
