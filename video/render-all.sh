#!/usr/bin/env bash
# Renders every promo video (or the ids given) with HyperFrames, then writes the web files:
#   public/videos/<id>/promo.mp4  (H.264, 1280x720, faststart, no audio)
#   public/videos/<id>/promo.webm (VP9, same size)
#   public/videos/<id>/poster.webp (frame 0, which is also the loop point)
# Needs node, ffmpeg and a built HyperFrames checkout (HYPERFRAMES_CLI, default ~/code/hyperframes).
set -euo pipefail

here="$(cd "$(dirname "$0")" && pwd)"
repo="$(dirname "$here")"
cli="${HYPERFRAMES_CLI:-$HOME/code/hyperframes/packages/cli/bin/hyperframes.mjs}"
max_bytes=$((3 * 1024 * 1024))

if [[ $# -gt 0 ]]; then
  ids=("$@")
else
  ids=($(node -e 'for (const p of require(process.argv[1]).projects) console.log(p.id)' "$here/projects.json"))
fi

# REUSE=1 leaves the generated compositions alone so their masters still count as fresh
if [[ "${REUSE:-0}" != 1 ]]; then node "$here/build.mjs" "${ids[@]}"; fi

for id in "${ids[@]}"; do
  src="$here/$id"
  out="$repo/public/videos/$id"
  master="$src/renders/master.mp4"
  mkdir -p "$out" "$src/renders"

  # REUSE=1 keeps a master that is newer than its composition (re-encode only)
  if [[ "${REUSE:-0}" == 1 && -f "$master" && "$master" -nt "$src/index.html" ]]; then
    echo "== $id: reusing $master"
  else
    echo "== $id: rendering with HyperFrames"
    node "$cli" render "$src" -o "$master" --quality delivery --workers "${WORKERS:-auto}" --quiet
  fi

  echo "== $id: encoding web files"
  ffmpeg -loglevel error -y -i "$master" -an -vf "scale=1280:720:flags=lanczos,format=yuv420p" \
    -c:v libx264 -preset veryslow -crf 26 -profile:v high -tune animation -movflags +faststart "$out/promo.mp4"
  ffmpeg -loglevel error -y -i "$master" -an -vf "scale=1280:720:flags=lanczos,format=yuv420p" \
    -c:v libvpx-vp9 -crf 38 -b:v 0 -row-mt 1 -deadline good -cpu-used 2 "$out/promo.webm"
  ffmpeg -loglevel error -y -i "$master" -vf "select=eq(n\,0),scale=1280:720:flags=lanczos" -frames:v 1 "$src/renders/poster.png"
  (cd "$repo" && node -e 'require("sharp")(process.argv[1]).webp({ quality: 82 }).toFile(process.argv[2])' "$src/renders/poster.png" "$out/poster.webp")

  for file in promo.mp4 promo.webm; do
    bytes=$(wc -c < "$out/$file" | tr -d ' ')
    seconds=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$out/$file")
    echo "   $file: $bytes bytes, ${seconds}s"
    if (( bytes > max_bytes )); then
      echo "   $file is over 3 MB: raise the CRF in video/render-all.sh" >&2
      exit 1
    fi
  done
done
