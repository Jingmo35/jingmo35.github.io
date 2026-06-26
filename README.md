# Jingmo 个人主页

中英双语的个人主页，纯静态（HTML + CSS + 原生 JS），托管在 GitHub Pages。

线上地址（部署后）：https://jingmo35.github.io

## 文件说明

| 文件 | 作用 |
|------|------|
| `index.html` | 页面结构（一般不用动） |
| `styles.css` | 样式。改主色：搜 `--accent` |
| `script.js` | 交互/渲染逻辑（一般不用动） |
| **`content.js`** | **所有文案和项目数据 —— 改内容只动这里** |
| `assets/` | 放头像、项目截图、简历 PDF |

## 本地预览

直接用浏览器打开 `index.html` 即可。

## 部署到 GitHub Pages

1. 在 GitHub 新建一个**公开**仓库，名字必须叫 `jingmo35.github.io`
2. 把本文件夹内容推上去：
   ```bash
   git init
   git add .
   git commit -m "init personal site"
   git branch -M main
   git remote add origin https://github.com/Jingmo35/jingmo35.github.io.git
   git push -u origin main
   ```
3. 仓库 → Settings → Pages → Source 选 `main` 分支 `/ (root)` → Save
4. 等 1–2 分钟，访问 https://jingmo35.github.io
