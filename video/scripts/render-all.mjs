// Render each explainer, encode for the web, write poster + Hebrew VTT into ../public/media/videos.
// Usage (from video/): node scripts/render-all.mjs [id ...]
import { execSync } from 'node:child_process'
import fs from 'node:fs'
const FPS = 30, INTRO = 66, LEAD = 8, TAIL = 12
const dur = JSON.parse(fs.readFileSync('src/durations.json', 'utf8'))
const captions = JSON.parse(fs.readFileSync('scripts/captions.json', 'utf8'))
const ids = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(captions)
const out = '../public/media/videos'
fs.mkdirSync(out, { recursive: true })
const ts = (s) => new Date(s * 1000).toISOString().slice(11, 23)
for (const id of ids) {
  execSync(`npx remotion render src/index.ts ${id} out/${id}.raw.mp4 --concurrency=8 --log=error`, { stdio: 'inherit' })
  execSync(`ffmpeg -v error -y -i out/${id}.raw.mp4 -c:v libx264 -preset slow -crf 26 -pix_fmt yuv420p -profile:v high -c:a aac -b:a 112k -ar 48000 -movflags +faststart ${out}/${id}.mp4`)
  execSync(`ffmpeg -v error -y -ss 4.2 -i out/${id}.raw.mp4 -frames:v 1 -vf scale=960:-2 -q:v 4 ${out}/${id}.jpg`)
  // captions: each narration line split into chunks, timed by character share
  let at = INTRO / FPS, vtt = 'WEBVTT\n\n', n = 1
  for (const [line, text] of captions[id]) {
    const d = dur[line]
    const start = at + LEAD / FPS
    const parts = text.split('|')
    const tot = parts.reduce((a, p) => a + p.length, 0)
    let c = 0
    for (const p of parts) {
      const a = start + (c / tot) * d
      c += p.length
      const b = start + (c / tot) * d
      vtt += `${n++}\n${ts(a)} --> ${ts(b)}\n${p.trim()}\n\n`
    }
    at += (LEAD + Math.ceil(d * FPS) + TAIL) / FPS
  }
  fs.writeFileSync(`${out}/${id}.he.vtt`, vtt)
  console.log('done', id, fs.statSync(`${out}/${id}.mp4`).size)
}
