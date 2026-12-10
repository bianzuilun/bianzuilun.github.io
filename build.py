#!/usr/bin/env python3
"""Build the personal blog using only the Python standard library."""
from html import escape
from pathlib import Path
import argparse
import re
import shutil
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parent
BASE = "https://bianzuilun.github.io/"
ROW = re.compile(r"(\d+)\. \*\*(.+?)\*\* (.+?)\s*\[([^\]]+)\]\((https://[^\s)]+)\)")
DESCRIPTION = "七条关于做产品、写作、学习和核验 AI 输出的短笔记。"

def read_notes(path):
    lines = [line.strip() for line in path.read_text(encoding="utf-8").splitlines() if line.strip()]
    if not lines or not lines[0].startswith("# "):
        raise ValueError("notes.md 必须从一个一级标题开始")
    result = []
    for i, line in enumerate(lines[1:], 1):
        match = ROW.fullmatch(line)
        if not match or int(match[1]) != i:
            raise ValueError(f"第 {i} 条的编号或来源链接格式不正确")
        url = urlsplit(match[5])
        if not url.hostname or url.username or url.password:
            raise ValueError(f"第 {i} 条的来源链接不正确")
        result.append((i, match[2], match[3], match[4], match[5]))
    if not result:
        raise ValueError("至少要有一条笔记")
    return lines[0][2:], result

def page(title, main, canonical=True):
    canon = f'<link rel="canonical" href="{BASE}">' if canonical else '<meta name="robots" content="noindex">'
    return f"""<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="{escape(DESCRIPTION)}">
{canon}
<title>{escape(title)}</title>
<link rel="stylesheet" href="/styles.css">
</head>
<body>
<a class="skip" href="#content">跳到正文</a>
{main}
</body>
</html>
"""

def build(out):
    title, notes = read_notes(ROOT / "notes.md")
    links = "\n".join(f'<li><a href="#note-{i}">{escape(t)}</a></li>' for i,t,*_ in notes)
    cards = "\n".join(f'<article id="note-{i}"><h2>{escape(t)}</h2><p>{escape(body)}</p>'
                         f'<p class="source"><a href="{escape(url, quote=True)}">{escape(label)}</a></p></article>'
                         for i,t,body,label,url in notes)
    home = f"""<header class="wrap"><p class="kicker">个人博客</p><h1>{escape(title)}</h1><p class="subtitle">{escape(DESCRIPTION)}</p></header>
<main class="wrap" id="content"><nav aria-labelledby="toc-title"><h2 id="toc-title">目录</h2><ol>{links}</ol></nav>{cards}</main>
<footer class="wrap"><a href="https://github.com/rockbenben/LearnData">LearnData 原项目</a></footer>"""
    missing = '<main class="wrap" id="content"><h1>这篇旧页面已下线</h1><p><a href="/">回到个人笔记</a></p></main>'
    out.mkdir(parents=True, exist_ok=True)
    (out / "index.html").write_text(page(title, home), encoding="utf-8")
    (out / "404.html").write_text(page("页面已下线 · " + title, missing, False), encoding="utf-8")
    shutil.copyfile(ROOT / "site" / "styles.css", out / "styles.css")
    (out / ".nojekyll").write_text("", encoding="utf-8")
    (out / "robots.txt").write_text(f"User-agent: *\nAllow: /\nSitemap: {BASE}sitemap.xml\n", encoding="utf-8")
    (out / "sitemap.xml").write_text(f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>{BASE}</loc></url></urlset>\n', encoding="utf-8")

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--out", type=Path, default=ROOT / "dist")
    build(parser.parse_args().out)
