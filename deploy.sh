#!/bin/bash
set -e

DIST="_dist"
INDEXNOW_KEY="d7ce4f4fe449416395bb2e9858f827e9"

rm -rf "$DIST"
mkdir -p "$DIST"

# Minify CSS and JS to temp files
bunx lightningcss-cli --minify style.css -o /tmp/_min.css
bunx terser script.js --compress --mangle -o /tmp/_min.js

# Inline both into a single HTML file
python3 - <<'EOF'
import re

css  = open('/tmp/_min.css').read()
js   = open('/tmp/_min.js').read()
html = open('index.html').read()

html = re.sub(r'<link rel="stylesheet" href="style\.css" />', f'<style>{css}</style>', html)
html = re.sub(r'<script src="script\.js"></script>', f'<script>{js}</script>', html)

open('_dist/index.html', 'w').write(html)
EOF

cp /tmp/_min.css "$DIST/style.css"
rm -f /tmp/_min.css /tmp/_min.js

# Copy remaining assets
cp favicon.svg favicon.ico favicon-192.png CNAME robots.txt 404.html _headers llms.txt BingSiteAuth.xml "$DIST/"
printf '%s\n' "$INDEXNOW_KEY" > "$DIST/$INDEXNOW_KEY.txt"
cp -r images itinerary-generator employee-events recycling-ops warehouse-ops \
      cutling undirect courier-ops mahjong-booking stya course-school-erp \
      parts-shop-cms emergency-dashboard club-leaderboard privacy locales "$DIST/"

# Canonical URLs and sitemap.xml (seo.py says why 404.html must ship).
python3 seo.py "$DIST"

# Cloudflare Web Analytics on every shipped page (one site for *.matsuokengo.com, split by host;
# traffic.ts in claude-house-rules reads it). Added here so a new page cannot ship without it.
python3 - "$DIST" <<'PY'
import pathlib, sys
tag = "<script defer src=\"https://static.cloudflareinsights.com/beacon.min.js\" data-cf-beacon='{\"token\": \"ca9784aea0cc4bf699f79f2ac42e5e31\"}'></script>"
for f in pathlib.Path(sys.argv[1]).rglob("*.html"):
    t = f.read_text(encoding="utf-8")
    if "cloudflareinsights" not in t and "</head>" in t:
        f.write_text(t.replace("</head>", tag + "\n</head>", 1), encoding="utf-8")
PY

# Self-hosted webfonts: subset + convert to woff2 fresh from source (build-fonts.sh),
# so the deployed fonts always match the current locales/ glyph set.
MK_FONTS_OUT="$DIST/fonts" bash build-fonts.sh

# Case-study screenshots are the content of those pages, so they get a bigger cap:
# a dashboard or data table resized to 512px tall is unreadable. Long edge 1600px.
find "$DIST" \( -name "Preview-*.png" -o -name "Screenshot-*.png" \) | while IFS= read -r f; do
  magick "$f" -resize '1600x1600>' "$f"
done

# Everything else (logos, icons, card art) stays small: max 512px height, never upscale.
find "$DIST" \( -name "*.png" -o -name "*.jpg" -o -name "*.jpeg" \) \
     ! -name "Preview-*" ! -name "Screenshot-*" | while IFS= read -r f; do
  magick "$f" -resize 'x512>' "$f"
done

# The link-preview image keeps its full 1200x630 size, so it is copied after the resize.
cp og.png "$DIST/"

# Convert PNGs to WebP (only keep if smaller)
find "$DIST" -name "*.png" | while IFS= read -r f; do
  out="${f%.png}.webp"
  cwebp -q 85 -quiet "$f" -o "$out"
  if [ "$(stat -f%z "$out")" -ge "$(stat -f%z "$f")" ]; then
    rm "$out"
  fi
done

# Use the smaller screenshot when available. Keep published PNG URLs working.
# Cloudflare must leave these public contact links as native mailto anchors.
python3 - "$DIST" <<'PYCODE'
import pathlib, re, sys

dist = pathlib.Path(sys.argv[1])
screenshots = re.compile(r'(<img\s+src=")((?:/|\./)(?:[^" ]*/)?(?:Preview|Screenshot)-[^" /]+)\.png(")')
email = re.compile(r'<a\b[^>]*href="mailto:kenneth@matsuokengo\.com"[^>]*>.*?</a>', re.S)

for page in dist.rglob("*.html"):
    html = page.read_text(encoding="utf-8")
    for match in screenshots.finditer(html):
        src = match[2]
        webp = (dist if src.startswith("/") else page.parent) / (src.lstrip("/") + ".webp")
        if webp.is_file():
            html = html.replace(match[0], f'{match[1]}{src}.webp{match[3]}')
    html = email.sub(r'<!--email_off-->\g<0><!--/email_off-->', html)
    page.write_text(html, encoding="utf-8")
PYCODE

# Minify SVGs
# One svgo run over every file: a bunx start per file cost ~11 s each.
find "$DIST" -name "*.svg" ! -name "stya-*" -print0 | xargs -0 bunx svgo --config svgo.config.js --quiet

# Upload straight to the Cloudflare Pages project `kengomatsuo` (matsuokengo.com). Its git hook watches the old GitHub
# repo, which stopped getting pushes when origin moved to GitLab, so a branch push never reached the site.
CLOUDFLARE_ACCOUNT_ID=a1727a82ac81158c3badc1225786b9ef bunx wrangler@4.169.1 pages deploy "$DIST" \
  --project-name kengomatsuo --branch gh-pages --commit-hash "$(git rev-parse HEAD)" --commit-dirty=true
rm -rf "$DIST"

echo "Deployed."
