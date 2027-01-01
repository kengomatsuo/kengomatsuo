#!/bin/bash
set -e

DIST="_dist"
INDEXNOW_KEY="d7ce4f4fe449416395bb2e9858f827e9"

rm -rf "$DIST"
mkdir -p "$DIST"

# Self-hosted webfonts: subset + convert to woff2 fresh from source (build-fonts.sh),
# so the deployed fonts always match the texts.
MK_FONTS_OUT="$DIST/fonts" bash build-fonts.sh

# Minify CSS and JS to temp files
bunx lightningcss-cli --minify style.css -o "$DIST/style.css"
bunx lightningcss-cli --minify typing-room.css -o /tmp/_room.css
bunx terser locales/strings.js script.js --compress --mangle -o /tmp/_min.js

# Inline them into a single HTML file, with the Latin font as bytes: a browser decodes a font
# named by a URL, even a data: one, after the first layout, whose rows would then change;
# a FontFace made from bytes is ready at once.
python3 - <<'EOF'
import base64, re

def put(pattern, text):
    global html
    html, n = re.subn(pattern, lambda _: text, html)
    assert n == 1, f'{pattern}: {n} matches in index.html'

css = open('_dist/style.css').read() + open('/tmp/_room.css').read()
rules = re.findall(r'@font-face\{[^}]*fonts/PlusJakartaSans\.woff2[^}]*\}', css)
assert len(rules) == 1, f'{len(rules)} rules for the Latin font'
css  = css.replace(rules[0], '')
face = base64.b64encode(open('_dist/fonts/PlusJakartaSans.woff2', 'rb').read()).decode()
js   = open('/tmp/_min.js').read()
html = open('index.html').read()

put(r'<link\s+rel="preload"\s+href="fonts/PlusJakartaSans\.woff2"[^>]*/>\s*',
    f'<script>document.fonts.add(new FontFace("Plus Jakarta Sans",'
    f'Uint8Array.from(atob("{face}"),c=>c.charCodeAt()),{{weight:"500 800"}}))</script>'
    f'<noscript><style>{rules[0]}</style></noscript>')
put(r'<link rel="stylesheet" href="style\.css" />', f'<style>{css}</style>')
put(r'\s*<link rel="stylesheet" href="typing-room\.css" />', '')
put(r'<script src="locales/strings\.js"></script>\s*', '')
put(r'<script src="script\.js"></script>', f'<script>{js}</script>')

open('_dist/index.html', 'w').write(html)
EOF

rm -f /tmp/_room.css /tmp/_min.js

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

# A film needs the built site without publishing it.
[ "$1" = --build-only ] && { echo "Built $DIST"; exit 0; }

# Upload straight to the Cloudflare Pages project `kengomatsuo` (matsuokengo.com). Its git hook watches the old GitHub
# repo, which stopped getting pushes when origin moved to GitLab, so a branch push never reached the site.
CLOUDFLARE_ACCOUNT_ID=a1727a82ac81158c3badc1225786b9ef bunx wrangler@4.177.0 pages deploy "$DIST" \
  --project-name kengomatsuo --branch gh-pages --commit-hash "$(git rev-parse HEAD)" --commit-dirty=true
rm -rf "$DIST"

echo "Deployed."
