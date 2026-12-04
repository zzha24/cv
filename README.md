# 张金梅 · 个人简历站

摄影与艺术科技方向的中文个人简历站，纯静态实现（HTML + CSS + 原生 JS），部署在 GitHub Pages。

- 线上地址：https://zzha24.github.io/cv/
- 仓库：https://github.com/zzha24/cv

## 视觉与动效

- 底色：近白奶油黄 `#FFFFFC` + 30px 波点（透明度 10%）
- 描边：2–3px 暖棕 `#463A2E`，硬投影贴纸感，圆角 20–32px
- 字体：`Manrope`（标题/数字）、`Noto Sans SC`（中文）、`Inter`（正文）——中性无衬线
- 米菲贴纸：`assets/miffy/*.png`（圆形贴纸，由 `assets/mascot.js` 注入），首页首屏/联系卡 + 每个页面的走动跑道
- 动效：贴纸浮动与摇摆、走马灯、页面底部小兔横穿、卡片悬浮抬升、滚动渐入；`prefers-reduced-motion` 下全部关闭
- 深色模式为「暖夜」：深棕底 + 金黄描边

## 页面结构

| 路径 | 说明 |
| --- | --- |
| `index.html` | 首页：首屏、米菲作品入口（5 只）、关于、能力、教育、活动荣誉、联系 |
| `projects/ink-bamboo.html` | 作品详情：《墨色竹韵》商业人像 |
| `projects/porcelain.html` | 作品详情：《瓷韵》商业人像 · 釉色三组 |
| `projects/street-life.html` | 作品详情：《市井烟火》新闻摄影 |
| `projects/field-study.html` | 作品详情：外景采风 · 藏区文化观察 |
| `projects/campus-dispatch.html` | 作品详情：校园纪实版面（四期编辑 + 一期摄影） |
| `styles.css` | 首页样式（设计变量、响应式、深浅主题、打印样式） |
| `projects/project-pages.css` | 作品详情页样式 |
| `script.js` | 主题切换与记忆、滚动动画、移动端菜单、复制邮箱、打印 |
| `assets/works/` | 作品图片（按项目分目录，每张图有 1600/1200 与 800/640 两个尺寸） |
| `assets/` | 头像、分享卡片图（`og-image.png`）、favicon |

## 本地预览

```bash
cd cv
python3 -m http.server 8000
# 打开 http://localhost:8000
```

直接双击 `index.html` 也可以，但建议用本地服务器，避免相对路径和字体加载差异。

## 部署（GitHub Pages）

仓库已开启 Pages：`Settings → Pages → Source: Deploy from a branch → main / (root)`。
每次向 `main` 推送后 1–2 分钟自动重新构建，无需额外操作：

```bash
git add -A
git commit -m "更新简历"
git push origin main
```

构建状态可在 `Settings → Pages` 查看。仓库根部已放置 `.nojekyll`，让 Pages 跳过 Jekyll 处理，避免带下划线/特殊字符的文件被忽略。

## 内容更新

1. **头像**：替换 `assets/IMG_4680.JPG`，并保持 `index.html` 里 `img` 的 `width`/`height` 为正方形尺寸。
2. **文字**：`index.html` 中各 `<section>` 按注释顺序对应「关于 / 能力 / 教育 / 作品 / 荣誉 / 联系」。
3. **邮箱与电话**：出现在三处，需同时修改
   - `index.html` 首屏 `.hero-contact`
   - `index.html` 联系区 `data-email` 与 `mailto:` / `tel:`
   - 作品详情页页脚（如需）
4. **新增作品**：复制任一 `projects/*.html` 改内容，并在 `index.html` 的 `.projects-grid` 中加卡片、在 `script.js` 的 `projectDetails` 中登记 `data-project`。
5. **分享卡片图**：改动标题文案后，重新生成 `assets/og-image.png`（1200×630）。

## 作品图片规范

- 目录：`assets/works/<项目 slug>/`，文件名用英文小写短横线。
- 尺寸：版面/跨栏大图 1600px 宽（另存 800px），人像与风光 1200px 宽（另存 640px）。
- 格式：JPEG，quality 82，progressive，去除 EXIF 精简体积。
- 首页卡片用 800/640 小图，详情页大图直接用 1600/1200，靠 `srcset` 自动选择。
- 每张图必须有中文 `alt` 与 `figcaption`；他人拍摄的照片要在 figcaption 或 `.credits` 注明署名。

## 导出 PDF 简历

联系区底部的「打印 / 存为 PDF」会调用浏览器打印，打印样式已针对 A4 优化（隐藏导航与装饰、联系方式置顶、约 2 页）：

```bash
# 或命令行直接生成
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --headless=new --disable-gpu --no-pdf-header-footer \
  --print-to-pdf=cv.pdf "https://zzha24.github.io/cv/"
```

## 已包含的能力

- 响应式布局（桌面 / 平板 / 手机），移动端折叠菜单
- 深浅色主题切换，选择写入 `localStorage`，首次访问跟随系统
- 滚动进入动画（`IntersectionObserver`），无 JS 时内容仍然可见
- SEO：`description`、`canonical`、Open Graph / Twitter 卡片、`Person` 结构化数据、`sitemap.xml`、`robots.txt`
- 自定义 404 页
- 可访问性：跳转主内容链接、作品卡片为真实 `<a>` 链接、焦点样式、`prefers-reduced-motion` 适配；axe-core 审计在浅色/深色主题下均为 0 violations

## 分支说明

- `main`：线上版本，用于 Pages 发布
- `feature/resume-page`、`gh-pages`：早期迭代分支，仅作历史保留
