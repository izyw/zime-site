# Zime 输入法主页 · 品牌与设计规范（brand-spec）

> 站点：<https://zime.heguluan.com/>（旧地址 <https://izyw.github.io/> 自动跳转）　仓库：`izyw/izyw.github.io`　对象：Zime 输入法 V1.6.7

## Design Read

```yaml
artifact: landing page（单页官网，GitHub Pages 静态站）
audience: 寻找开源、轻量、默认离线的 Windows 中文输入法的中文用户与开发者
visual-language: 「笺谱」— 中文笺纸的编辑设计：纸白与暖墨两块底色、发丝界格、单一朱砂强调、宋体（Noto Serif SC）做标题、黑体（Noto Sans SC）做正文
mode: greenfield
visual-variance: 6
motion-intensity: 3
information-density: 6
asset-dependence: 9
brand-fidelity: 10
```

**一句话方向**：把主页做成一本摊开的「笺谱」——纸是底，墨是字，朱砂只用于该被看见的地方（按钮、序号、批注线、印章）；产品影像全部用 V1.6.7 的真实截图，浅色内容对应「素笺」、深色内容对应「暖墨」，站点主题切换时实拍图同步切换。

## 真实素材（Asset Protocol）

| 素材 | 路径（本站） | 来源 | 说明 |
|---|---|---|---|
| 品牌 Logo | `assets/img/zime-icon.png` | `zime/crates/zime-setup/assets/zime.ico` 的 256×256 帧 | 朱砂圆角方形 + 白色 Z，RGBA 透明圆角；未重绘 |
| 站点图标 | `favicon.ico`、`assets/img/icon-32/192/512.png`、`apple-touch-icon.png` | 同上 | 同源缩放；apple-touch 铺纸白底 |
| 候选窗 · 单栏（单行紧凑）· 浅 / 深 | `assets/img/cand_single_light.png`、`cand_single_dark.png` | 本机 Zime V1.6.7 实机抓取：`PrintWindow` 候选窗（`CAND nihao`，`cand_style=single`，每页 7） | 427×44，无拼音行，7 个候选一行、不折行 |
| 候选窗 · 双栏（双行）· 浅 / 深 | `assets/img/cand_double_light.png`、`cand_double_dark.png` | 同上（`cand_style=double`，每页 7） | 427×70，上行拼音串与页码 `-1-`，下行 7 个候选一行排完、不折行 |
| 状态栏 · 浅 / 深 | `assets/img/bar_light.png`、`bar_dark.png` | 同上 | 288×36，含左侧 Z 图标 |
| 设置 · 外观 · 浅 / 深 | `assets/img/settings_light_appearance.png`、`settings_dark_appearance.png` | 同上 | 716×799，V1.6.7 重排后的外观页 |
| 社交分享图 | `assets/img/og.png` | `tools/og-card.html` 无头浏览器渲染 | 1200×630，素材同源（单栏 + 双栏实拍） |

**未采用的真实截图及原因**（均为公开截图，但含本机痕迹或与默认口径不一致）：

- `settings_*_voice.png`：显示本机用户目录路径（`C:\Users\lenovo\…`）与已装模型目录。
- `settings_*_dict.png`：含真实用户词频与最近学习时间。
- `settings_*_im.png`：含本机已安装输入法列表与移除记录时间戳。
- `settings_*_shortcuts.png`：截图为既有用户配置（语音键 `Alt+V` 已开启），与代码默认值（`Ctrl+Alt+V`，默认关闭）不一致。
- `docs/screenshots/cand_light.png`、`cand_dark.png`（430×104）：V1.6.7 回归基线按每页 9 个录制，双行形态第 2 行折出 7 + 2 项，不适用于首屏「双栏不折行」的展示；首屏与候选窗章节改用上方两张按默认每页 7 个重新实机抓取的图。

**品牌色 token 真源**：`zime/crates/zime-server/src/theme.rs`（`LIGHT` / `DARK`，默认皮肤「素笺 SuJian」）。

**字体**：系统自带 `NotoSansSC-VF.ttf`、`NotoSerifSC-VF.ttf`、`CascadiaMono.ttf`（均为 SIL OFL 1.1），由 `tools/subset_fonts.py` 按页面用字子集化为 woff2 存入 `assets/fonts/`，页面不请求任何外部字体或 CDN。

## Design Decisions

- **Anchor / recipe**：custom（无现成 recipe；取产品自身「素笺」配色与笺纸竖行界格）
- **Color palette**（由品牌 token 派生，未引入新色相）：

| Token | 浅色 · 素笺 | 深色 · 暖墨 | 来源 |
|---|---|---|---|
| `--paper` | `#F4F1EA` | `#151514` | 纸底（浅于/深于表面一档，由 brand 中性色派生） |
| `--surface` | `#FFFFFF` | `#1B1B19` | brand `LIGHT/DARK surface`，与真实截图底色同值，图片无缝融入 |
| `--surface-2` | `#FAF8F3` | `#222220` | 内嵌代码块底 |
| `--line` | `#E3DFD6` | `#2F2E2B` | 界格发丝线 |
| `--line-strong` | `#CFC9BC` | `#3D3B37` | 键帽 / 分隔强调线 |
| `--ink` | `#1B1A18` | `#F3F1EC` | brand `ink` |
| `--ink-2` | `#67645E` | `#A6A29A` | brand `ink2` |
| `--ink-3` | `#6F6B63` | `#9A958B` | 在 brand `ink3` 上略提对比度以满足小字号 4.5:1 |
| `--accent` | `#C2462C` | `#EC6A4C` | brand `accent`（朱砂） |
| `--accent-text` | `#B03E26` | `#EC6A4C` | 纸底上的朱砂小字（对比度 ≥ 4.5:1） |
| `--accent-soft` | `rgba(194,70,44,.10)` | `rgba(236,106,76,.14)` | 选中浅底（对应产品 4% / 8% 的界面用法） |
| `--on-accent` | `#FFFFFF` | `#1B1A18` | 朱砂底上的字（浅取纸白、深取深墨，与产品按钮一致） |
| `--band-bg` | `#1B1A18` | `#101010` | 墨色区块（语音 / 页脚） |
| `--band-ink` | `#F3F1EC` | `#F3F1EC` | 墨色区块文字 |
| `--band-muted` | `#A6A29A` | `#A6A29A` | 墨色区块次级文字 |
| `--band-accent` | `#EC6A4C` | `#EC6A4C` | 墨色区块强调色 |

- **Typography**：display `Noto Serif SC 900`（H1、数据大字）；标题 / 词标 / 术语 `Noto Serif SC 600`；正文 `Noto Sans SC 400`；标签与按钮 `Noto Sans SC 600`；键帽与代码 `Cascadia Mono 400`。
  - 字阶：H1 `clamp(46px, 6.3vw, 90px)`；H2 `clamp(30px, 3.5vw, 48px)`；正文 16–17px / 行高 1.8–1.95；微标签 11.5–12.5px，字距 0.14–0.2em。
- **Spacing**：4 的倍数栅格；容器 `min(100% - 80px, 1200px)`（≤600px 为 `100% - 36px`）；section 垂直节奏 `clamp(68px, 8.5vw, 120px)`。
- **Border-radius**：窗口 / 卡片 12–16px，按钮 10px，键帽 6px，印章 3px（沿用产品 12 / 8 的圆角气质）。
- **Shadow hierarchy**：以发丝边线为主，阴影只给真实窗口感——1 级 `0 1px 2px rgba(27,26,24,.05), 0 16px 36px -24px rgba(27,26,24,.28)`；2 级 `0 2px 4px rgba(27,26,24,.05), 0 32px 64px -36px rgba(27,26,24,.38)`；深色主题改用更深的黑色投影。
- **Motion**：入场 `opacity 0→1` + `translateY(14px→0)`，时长 0.7s，缓动 `cubic-bezier(.22,.61,.36,1)`，以 `--d` 做 60ms 级联；印章落定 0.65s 自 1.22 倍 / 6° 回正到 2°；按钮 hover 上移 1px；全部在 `prefers-reduced-motion: reduce` 下关闭并直接呈现终态。
- **图标**：仅 UI 图标（GitHub、太阳 / 月亮、下载、外链、复制 / 勾选）为内联 SVG 线稿；产品影像一律使用真实 PNG，不用 CSS 剪影或手绘 SVG 冒充。

## 信息架构

1. **首屏**：主张「把中文，写回纸上。」+ 真实候选窗两种形态（单栏 · 默认 / 双栏，均不折行）+ 状态栏 + 下载与源码入口
2. **其一 · 输入**：四套方案、约 187 万条词条、模糊音、纠错、符号 / Emoji 候选
3. **其二 · 候选窗**：真实候选窗大图与部件标注、状态栏、形态与可调范围
4. **其三 · 离线语音**（墨色区块）：CER 0.64% / 480 ms / 33.8 ms 三项实测与四条说明
5. **其四 · 工具**：v 键符号面板、自定义短语、自定义标点键、截图工具
6. **其五 · 设置**：八个标签页清单 + 设置外观页实拍（随主题切换浅 / 深）
7. **其六 · 快捷键**：8 个全局热键的默认键位与默认启停
8. **其七 · 安装**：四步安装、下载面板（大小与 SHA-256、复制校验值）、最近三个版本更新记录
9. **页脚**（墨色区块）：项目链接、致谢、许可

## 事实口径

- 全部功能、数字、版本（V1.6.7）、安装包大小（65,700,774 字节）与 SHA-256 均取自 `zime/README.md`、`CHANGELOG.md`、`crates/zime-settings/src/main.rs`（`HOT_ACTS`）与 GitHub Release `v1.6.7`，未编造数据、评价或 logo 墙。
- 热键默认值以 `HOT_ACTS` 为准：仅「框选截图 `Alt+A`」「简 / 繁切换 `Ctrl+Shift+F`」默认开启，其余六项默认关闭（含语音输入 `Ctrl+Alt+V`）。
