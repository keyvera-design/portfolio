#!/bin/bash
# Records every case-study flow in a light and a dark take, then encodes mp4 + poster into public/work/case/.
set -e
cd "$(dirname "$0")/.."
OUT=../../public/work/case
# pass flow names to record only those
for k in ${@:-sd-quiz sd-feed sd-stylist lq-before lq-shop lq-new lq-plus}; do
  for t in light dark; do
    bg=$([ $t = light ] && echo '#ffffff' || echo '#1a1a1d')
    suf=$([ $t = light ] && echo '' || echo '-dark')
    python3 -c "import json,sys;c=json.load(open('case/$k.json'));c['bg']='$bg';c['out']='case/$k$suf';json.dump(c,open('case/tmp.json','w'))"
    node rec.mjs case/tmp.json >/dev/null
    ffmpeg -y -loglevel error -i case/$k$suf.webm -c:v libx264 -preset slow -crf 26 -pix_fmt yuv420p -movflags +faststart -an $OUT/$k$suf.mp4
    ffmpeg -y -loglevel error -ss 1.2 -i $OUT/$k$suf.mp4 -frames:v 1 -q:v 3 $OUT/$k$suf-poster.jpg
    rm -f case/$k$suf.webm
    echo "ok $k$suf"
  done
done
rm -f case/tmp.json
