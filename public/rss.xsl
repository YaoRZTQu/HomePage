<?xml version="1.0" encoding="utf-8"?>
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform" xmlns:atom="http://www.w3.org/2005/Atom">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html lang="zh-CN">
      <head>
        <meta charset="utf-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1"/>
        <title><xsl:value-of select="/rss/channel/title"/> · RSS 订阅</title>
        <style>
          :root {
            --bg: #f4f2ec;
            --fg: #151513;
            --muted: #6d6a62;
            --border: #ded8cc;
            --surface: #fbfaf6;
            --accent: #1f4d45;
            --accent-fg: #f9f7f0;
          }
          @media (prefers-color-scheme: dark) {
            :root {
              --bg: #11110f;
              --fg: #f3f0e7;
              --muted: #aaa49a;
              --border: #2d2a25;
              --surface: #171613;
              --accent: #d8c8a8;
              --accent-fg: #191713;
            }
          }
          * { box-sizing: border-box; }
          body {
            margin: 0;
            font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", sans-serif;
            background: var(--bg);
            color: var(--fg);
            line-height: 1.7;
          }
          .wrap {
            max-width: 760px;
            margin: 0 auto;
            padding: 48px 20px 64px;
          }
          .banner {
            background: var(--surface);
            border: 1px solid var(--border);
            border-radius: 16px;
            padding: 24px 26px;
          }
          .badge {
            display: inline-block;
            font-size: 12px;
            font-weight: 600;
            color: var(--accent);
            letter-spacing: 0.06em;
            text-transform: uppercase;
            margin-bottom: 8px;
          }
          h1 {
            margin: 0;
            font-size: 26px;
            line-height: 1.3;
          }
          .desc {
            margin: 10px 0 0;
            color: var(--muted);
            font-size: 15px;
          }
          .feed-box {
            margin-top: 18px;
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
            align-items: center;
          }
          .feed-url {
            flex: 1;
            min-width: 220px;
            padding: 9px 12px;
            border-radius: 8px;
            border: 1px solid var(--border);
            background: var(--bg);
            color: var(--fg);
            font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
            font-size: 13px;
            word-break: break-all;
          }
          .btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            padding: 9px 16px;
            border-radius: 8px;
            border: 1px solid var(--border);
            background: var(--accent);
            color: var(--accent-fg);
            font-size: 13px;
            font-weight: 600;
            text-decoration: none;
            cursor: pointer;
          }
          .btn-secondary {
            background: transparent;
            color: var(--fg);
          }
          .links {
            margin-top: 16px;
            display: flex;
            gap: 12px;
            flex-wrap: wrap;
          }
          .section-title {
            margin: 36px 0 14px;
            font-size: 14px;
            font-weight: 600;
            color: var(--muted);
            text-transform: uppercase;
            letter-spacing: 0.05em;
          }
          .post {
            display: block;
            text-decoration: none;
            color: inherit;
            background: var(--surface);
            border: 1px solid var(--border);
            border-radius: 12px;
            padding: 18px 20px;
            margin-bottom: 12px;
            transition: border-color 160ms ease, transform 160ms ease;
          }
          .post:hover {
            border-color: var(--accent);
            transform: translateY(-1px);
          }
          .post-title {
            margin: 0;
            font-size: 17px;
            font-weight: 600;
          }
          .post-desc {
            margin: 6px 0 0;
            font-size: 14px;
            color: var(--muted);
          }
          .post-meta {
            margin-top: 10px;
            font-size: 12px;
            color: var(--muted);
          }
        </style>
      </head>
      <body>
        <main class="wrap">
          <section class="banner">
            <span class="badge">RSS 2.0 订阅源</span>
            <h1><xsl:value-of select="/rss/channel/title"/></h1>
            <p class="desc">
              这是一个供 RSS 阅读器（如 Follow、NetNewsWire、Reeder、Inoreader）使用的订阅地址。复制下方链接粘贴到阅读器即可自动追踪更新。
            </p>
            <div class="feed-box">
              <div class="feed-url" id="feed-url">
                <xsl:value-of select="/rss/channel/atom:link/@href"/>
              </div>
              <button type="button" class="btn" id="copy-btn">复制订阅地址</button>
            </div>
            <div class="links">
              <a class="btn btn-secondary">
                <xsl:attribute name="href"><xsl:value-of select="/rss/channel/link"/></xsl:attribute>
                返回首页
              </a>
              <a class="btn btn-secondary">
                <xsl:attribute name="href"><xsl:value-of select="/rss/channel/link"/>/blog</xsl:attribute>
                浏览全部文章
              </a>
            </div>
          </section>

          <h2 class="section-title">最新文章</h2>
          <xsl:for-each select="/rss/channel/item">
            <a class="post">
              <xsl:attribute name="href"><xsl:value-of select="link"/></xsl:attribute>
              <h3 class="post-title"><xsl:value-of select="title"/></h3>
              <p class="post-desc"><xsl:value-of select="description"/></p>
              <div class="post-meta"><xsl:value-of select="pubDate"/></div>
            </a>
          </xsl:for-each>
        </main>
        <script>
          (function () {
            var btn = document.getElementById("copy-btn");
            var urlEl = document.getElementById("feed-url");
            if (!btn || !urlEl) return;
            btn.addEventListener("click", function () {
              var text = (urlEl.textContent || "").trim();
              if (navigator.clipboard) {
                navigator.clipboard.writeText(text).then(function () {
                  btn.textContent = "已复制";
                  setTimeout(function () { btn.textContent = "复制订阅地址"; }, 1800);
                });
              }
            });
          })();
        </script>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
