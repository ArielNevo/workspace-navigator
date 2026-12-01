#!/bin/bash
# Green-screen SadTalker clip -> stacked-alpha H.264 (colour on top, matte below), RGBA poster and Hebrew VTT.
# Usage: scripts/stack-avatar.sh <clip-id> <sadtalker.mp4>
set -e
ID="$1"; IN="$2"; OUT="public/media/avatar"
FF="$HOME/AI-Studio/bin/ffmpeg"; [ -x "$FF" ] || FF=ffmpeg
FP="$HOME/AI-Studio/bin/ffprobe"; [ -x "$FP" ] || FP=ffprobe
KEY="chromakey=0x00ff00:0.16:0.06"
"$FF" -y -loglevel error -i "$IN" -filter_complex \
  "[0:v]scale=480:480:flags=lanczos,format=yuv444p,$KEY,format=yuva444p,split[k1][k2];[k1]format=gbrap,despill=type=green,format=yuv420p[c];[k2]alphaextract,format=gray,format=yuv420p[m];[c][m]vstack" \
  -c:v libx264 -crf 22 -preset slow -pix_fmt yuv420p -movflags +faststart -c:a aac -b:a 96k "$OUT/$ID-stacked.mp4"
if [ ! -f "$OUT/poster.png" ]; then
  "$FF" -y -loglevel error -i "$IN" -vf "scale=480:480:flags=lanczos,format=yuv444p,$KEY,format=gbrap,despill=type=green,format=rgba" -frames:v 1 "$OUT/poster.png"
fi
D=$("$FP" -v error -show_entries format=duration -of default=nw=1:nk=1 "$IN")
node -e '
const fs=require("fs");const [id,d]=[process.argv[1],parseFloat(process.argv[2])];
const row=fs.readFileSync("media-src/avatar/captions.tsv","utf8").trim().split("\n").map(l=>l.split("\t")).find(r=>r[0]===id);
const parts=row[1].split("|");const tot=parts.reduce((a,p)=>a+p.length,0);let c=0;
const ts=s=>new Date(s*1000).toISOString().slice(11,23);
let out="WEBVTT\n\n";parts.forEach((p,i)=>{const a=c/tot*d;c+=p.length;const b=c/tot*d;out+=`${i+1}\n${ts(a)} --> ${ts(b)}\n${p.trim()}\n\n`;});
fs.writeFileSync(`public/media/avatar/${id}.he.vtt`,out);' "$ID" "$D"
ls -la "$OUT/$ID"*
