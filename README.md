# 苑轩昊 · 个人技术主页

面向 GitHub Pages 的静态个人主页。发布分支的根目录包含 `index.html` 和 `assets/`。

## 本地预览

在本目录执行 `python3 -m http.server 8000`，然后打开 http://localhost:8000。

## 内容维护

- `index.html` 包含个人资料和教育经历。
- `content.js` 包含项目和实习数据。已有条目的 `slug` 对应详情链接。
- `assets/xuanhao-yuan-cv.pdf` 是主页的公开简历。

## GitHub Pages

将本目录里的文件和子目录放到 `ruixywie.github.io` 仓库根目录。选择 **Settings → Pages → Build and deployment → Deploy from a branch → main → /(root) → Save**。后续向发布分支推送会更新网页。
