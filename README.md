# Zime 输入法主页

站点：<https://zime.heguluan.com/>（GitHub Pages 自定义域名；旧地址 <https://izyw.github.io/> 自动跳转；仓库 `izyw/izyw.github.io`）

单页静态站点，无构建步骤、无外部字体 / CDN / 统计脚本。设计规范、素材来源与事实口径见 [`brand-spec.md`](brand-spec.md)。

## 结构

```
index.html              单页（首屏 / 输入 / 候选窗 / 离线语音 / 工具 / 设置 / 快捷键 / 安装 / 页脚）
assets/css/style.css    设计 token 与全部样式（含深浅两套主题、响应式与 prefers-reduced-motion）
assets/js/main.js       主题切换（换图 + 记忆 + 跟随系统）、顶栏滚动线、印章落定、reveal、复制 SHA-256
assets/fonts/*.woff2    Noto Serif SC / Noto Sans SC / Cascadia Mono 子集（SIL OFL 1.1）
assets/img/*            品牌图标与 Zime V1.6.7 实机截图（候选窗单栏 / 双栏、状态栏、设置外观页）及 og.png
tools/subset_fonts.py   按页面用字重建 assets/fonts/*.woff2
tools/og-card.html      社交分享图源文件（1200×630，渲染为 assets/img/og.png）
brand-spec.md           品牌与设计规范（素材表、token、信息架构、事实口径）
CNAME                   GitHub Pages 自定义域名：zime.heguluan.com
```

## 本地预览

```bash
python -m http.server 8777 --bind 127.0.0.1
# http://127.0.0.1:8777/           浅色 / 跟随系统
# http://127.0.0.1:8777/?theme=dark  强制深色
```

## 改动时注意

- **域名**：`zime.heguluan.com` 在 Cloudflare DNS（`matt/ruth.ns.cloudflare.com`）加一条 CNAME：`zime` → `izyw.github.io`，代理状态选「仅 DNS」（灰云），否则 GitHub Pages 无法签发 HTTPS 证书。换域名时同步改 `CNAME`、`index.html` 的 canonical / `og:url` / `og:image`、`og-card.html` 的域名并重出 `og.png`。
- **改文案后重跑字体子集**：`python tools/subset_fonts.py`（读取 `index.html` 与 `assets/js/main.js` 的用字，生成 5 个 woff2；若出现 `missing > 0` 需检查字体是否缺字）。
- **重出分享图**：以 1200×630 视口渲染 `tools/og-card.html`，覆盖 `assets/img/og.png`。
- **截图**：只放 Zime 实机截图（`crates/zime-server` 候选窗 / 状态栏、`crates/zime-settings` 设置页），用浅 / 深文件名区分并带 `data-light` / `data-dark` 供主题切换；不要用 CSS / SVG 仿画产品界面，也不要放入含本机路径、真实词频或个人配置的截图。
- **升版**：同步更新 `index.html` 中的版本号（首屏 kicker、下载按钮、`#download` 面板、最近更新）、安装包直链与大小、SHA-256，以及 `og-card.html` 的版本号后重出 `og.png`。
