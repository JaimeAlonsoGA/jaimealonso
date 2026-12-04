#!/usr/bin/env bash
# Renders every promo video (or the ids given) with HyperFrames, then writes the web files:
#   public/videos/<id>/promo.mp4   (H.264, 1280x720, faststart, no audio)
#   public/videos/<id>/promo.webm  (VP9, same size)
#   public/videos/<id>/poster.webp (frame 0, which is also the loop point)
# Each video/<id>/ is a HyperFrames project (index.html, compositions/, assets/, STORYBOARD.md).
# Needs node, ffmpeg and a built HyperFrames checkout (HYPERFRAMES_CLI, default ~/code/hyperframes).
# REUSE=1 re-encodes an existing video/<id>/renders/master.mp4 instead of rendering again.
set -euo pipefail

here="$(cd "$(dirname "$0")" && pwd)"
repo="$(dirname "$here")"
cli="${HYPERFRAMES_CLI:-$HOME/code/hyperframes/packages/cli/bin/hyperframes.mjs}"
max_bytes=$((3 * 1024 * 1024))

if [[ $# -gt 0 ]]; then
  ids=("$@")
else
  ids=(antopic sona grasshopper magic-envelope quickeys)
fi

size() { wc -c < "$1" | tr -d ' '; }

for id in "${ids[@]}"; do
  src="$here/$id"
  out="$repo/public/videos/$id"
  master="$src/renders/master.mp4"
  mkdir -p "$out" "$src/renders"

  if [[ "${REUSE:-0}" == 1 && -f "$master" ]]; then
    echo "== $id: reusing $master"
  else
    echo "== $id: rendering with HyperFrames"
    (cd "$repo" && node "$cli" render "video/$id" -o "$master" --quality delivery --workers "${WORKERS:-auto}" --quiet)
  fi

  echo "== $id: encoding web files"
  scale="scale=1280:720:flags=lanczos,format=yuv420p"
  # Start at a high quality and step down only as far as the 3 MB budget needs
  for crf in 23 26 29 32 35; do
    ffmpeg -loglevel error -y -i "$master" -an -vf "$scale" -c:v libx264 -preset veryslow -crf "$crf" \
      -profile:v high -movflags +faststart "$out/promo.mp4"
    (( $(size "$out/promo.mp4") <= max_bytes )) && break
  done
  # VP9 in constrained quality: CRF 34, capped at the bitrate that fits ~2.8 MB over this duration
  seconds=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$master")
  cap=$(node -e 'console.log(Math.floor(2.8 * 8 * 1024 * 1024 / Number(process.argv[1])))' "$seconds")
  for pass in 1 2; do
    target="$out/promo.webm"; [[ $pass == 1 ]] && target=/dev/null
    ffmpeg -loglevel error -y -i "$master" -an -vf "$scale" -c:v libvpx-vp9 -crf 34 -b:v "$cap" -maxrate "$cap" \
      -row-mt 1 -deadline good -cpu-used 2 -pass "$pass" -passlogfile "$src/renders/vp9" -f webm "$target"
  done
  ffmpeg -loglevel error -y -i "$master" -vf "select=eq(n\,0),scale=1280:720:flags=lanczos" -frames:v 1 "$src/renders/poster.png"
  (cd "$repo" && node -e 'require("sharp")(process.argv[1]).webp({ quality: 82 }).toFile(process.argv[2])' "$src/renders/poster.png" "$out/poster.webp")

  for file in promo.mp4 promo.webm; do
    bytes=$(size "$out/$file")
    seconds=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$out/$file")
    echo "   $file: $bytes bytes, ${seconds}s"
    if (( bytes > max_bytes )); then
      echo "   $file is still over 3 MB at the lowest quality step" >&2
      exit 1
    fi
  done
done
