"""Add the site favicon, canonical URLs and sitemap to the built site.

Sitemap dates come from the last source commit for each index page.

Cloudflare Pages answers every unknown path with the home page and 200 when the
build has no top-level 404.html, so deploy.sh must keep copying 404.html.
"""
import pathlib
import subprocess
import sys

BASE = "https://matsuokengo.com"
FAVICON_LINKS = (
    '<link rel="icon" href="/favicon.svg" type="image/svg+xml" />\n'
    '    <link rel="icon" href="/favicon.ico" sizes="48x48" />\n'
    '    <link rel="icon" href="/favicon-192.png" type="image/png" sizes="192x192" />'
)


def main(dist: pathlib.Path) -> None:
    urls = []
    for page in sorted(dist.rglob("*.html")):
        html = page.read_text(encoding="utf-8")
        if FAVICON_LINKS not in html:
            html = html.replace("</head>", f"  {FAVICON_LINKS}\n  </head>", 1)
        if page.name != "index.html":
            page.write_text(html, encoding="utf-8")
            continue
        rel = page.parent.relative_to(dist).as_posix()
        url = BASE + "/" + ("" if rel == "." else rel + "/")
        if 'rel="canonical"' not in html:
            html = html.replace("</title>", f'</title>\n    <link rel="canonical" href="{url}" />', 1)
        page.write_text(html, encoding="utf-8")
        src = "index.html" if rel == "." else f"{rel}/index.html"
        day = subprocess.run(["git", "log", "-1", "--format=%cs", "--", src],
                             capture_output=True, text=True).stdout.strip()
        urls.append((url, day))
    body = "".join(f"<url><loc>{u}</loc>" + (f"<lastmod>{d}</lastmod>" if d else "") + "</url>\n"
                   for u, d in urls)
    (dist / "sitemap.xml").write_text(
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + body + "</urlset>\n",
        encoding="utf-8")
    print(f"sitemap.xml: {len(urls)} pages")


if __name__ == "__main__":
    main(pathlib.Path(sys.argv[1]))
