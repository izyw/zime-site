#!/usr/bin/env python3
"""按页面实际用字子集化字体，生成 assets/fonts/*.woff2。

用法：
    python tools/subset_fonts.py [--font-dir C:/Windows/Fonts]

依赖：fonttools、brotli（pip install fonttools brotli）。
字形来源为系统自带的 Noto Sans SC / Noto Serif SC / Cascadia Mono（均为 SIL OFL 1.1）。
页面文案改动后重新运行本脚本，子集即可覆盖新增的字。
"""
from __future__ import annotations

import argparse
import pathlib
import sys

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "assets" / "fonts"

# (源字体文件名, 输出文件名, 固定字重)  —— 与 assets/css/style.css 的 @font-face 对应
FACES = [
    ("NotoSansSC-VF.ttf", "sans-400.woff2", 400),
    ("NotoSansSC-VF.ttf", "sans-600.woff2", 600),
    ("NotoSerifSC-VF.ttf", "serif-600.woff2", 600),
    ("NotoSerifSC-VF.ttf", "serif-900.woff2", 900),
    ("CascadiaMono.ttf", "mono-400.woff2", 400),
]

ASCII = "".join(chr(c) for c in range(0x20, 0x7F))
# 常用中文标点与站内出现的箭头 / 数学符号，保证即使文案微调也不缺字
EXTRA = "，。、；：？！…—·「」『』（）《》〈〉【】〔〕“”‘’～￥→←↑↓↗↘×÷≥≤±°"


def page_chars() -> str:
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    js = (ROOT / "assets" / "js" / "main.js").read_text(encoding="utf-8")
    chars = set(html + js + ASCII + EXTRA)
    # 去掉控制字符与代理区
    return "".join(sorted(c for c in chars if c >= " " and not (0xD800 <= ord(c) <= 0xDFFF)))


def build_face(src_path: pathlib.Path, out_name: str, weight: int, text: str) -> None:
    font = TTFont(str(src_path))
    had_fvar = "fvar" in font

    opts = subset.Options()
    opts.layout_features = ["*"]      # 保留 vert / locl / ccmp 等全部特性
    opts.name_IDs = ["*"]
    opts.name_languages = ["*"]
    opts.notdef_outline = True
    opts.recalc_bounds = True

    subsetter = subset.Subsetter(options=opts)
    subsetter.populate(text=text)
    subsetter.subset(font)

    if had_fvar:
        # 站点在 @font-face 里自行声明字族与字重，无需改写字体内部 name / STAT
        instantiateVariableFont(font, {"wght": weight}, inplace=True, updateFontNames=False)

    font.flavor = "woff2"
    out_path = OUT_DIR / out_name
    font.save(str(out_path))
    font.close()

    # 回读校验：统计文本中该字体无法覆盖的字符
    check = TTFont(str(out_path))
    cmap = check.getBestCmap()
    missing = sorted({c for c in text if ord(c) not in cmap and c not in "\n\r\t"})
    size_kb = out_path.stat().st_size / 1024
    print(f"{out_name:<18} {size_kb:7.1f} KB  weight={weight}  missing={len(missing)}")
    if missing and len(missing) < 80:
        print("   未覆盖字符：" + "".join(missing))
    check.close()


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--font-dir", default="C:/Windows/Fonts", help="源字体所在目录")
    args = parser.parse_args()
    font_dir = pathlib.Path(args.font_dir)

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    text = page_chars()
    cjk = sum(1 for c in text if ord(c) > 0x2E80)
    print(f"页面用字：共 {len(text)} 个字符（其中 CJK {cjk} 个）")

    for src_name, out_name, weight in FACES:
        src = font_dir / src_name
        if not src.exists():
            print(f"[跳过] 找不到源字体 {src}", file=sys.stderr)
            return 1
        face_text = (ASCII + EXTRA) if out_name.startswith("mono-") else text
        build_face(src, out_name, weight, face_text)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
