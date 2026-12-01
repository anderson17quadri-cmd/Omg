#!/usr/bin/env node
// Uso:
//   node render.js short.html --frames [pasta]     -> folha de QA (1 quadro por cena + capa) em pasta/folha.jpg
//   node render.js short.html --mp4 saida.mp4      -> MP4 1080x1920 30fps quadro a quadro + capa.jpg ao lado
//   node render.js short.html --sheet [pasta]      -> folha de personagem (requer window.characterSheet() no HTML)
// O HTML precisa expor window.render(t), window.DURATION, window.SCENES e window.showCover().
const { chromium } = require('playwright');
const { spawn, execFileSync } = require('child_process');
const path = require('path'); const fs = require('fs');

const [html, mode, outArg] = process.argv.slice(2);
if (!html || !mode) { console.error('uso: render.js <html> --frames|--mp4|--sheet [saida]'); process.exit(1); }
const url = 'file://' + path.resolve(html);

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(url); await p.evaluate(() => document.body.classList.add('capture'));

  if (mode === '--mp4') {
    const out = path.resolve(outArg || 'short.mp4');
    const D = await p.evaluate(() => window.DURATION); const N = Math.round(D * 30);
    const ff = spawn('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', '30', '-i', '-',
      '-c:v', 'libx264', '-crf', '20', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let i = 0; i < N; i++) {
      await p.evaluate(t => window.render(t), i / 30);
      const buf = await p.screenshot({ type: 'jpeg', quality: 92 });
      if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
      if (i % 300 === 0) console.log(`quadro ${i}/${N}`);
    }
    ff.stdin.end(); await new Promise(r => ff.on('close', r));
    await p.evaluate(() => window.showCover());
    await p.screenshot({ path: path.join(path.dirname(out), 'capa.jpg'), type: 'jpeg', quality: 95 });
    console.log('ok', out, `${(fs.statSync(out).size / 1e6).toFixed(1)} MB`);
  } else {
    const dir = path.resolve(outArg || 'qa'); fs.mkdirSync(dir, { recursive: true });
    const files = [];
    if (mode === '--sheet') {
      await p.evaluate(() => window.characterSheet()); const f = path.join(dir, 'personagens.jpg');
      await p.screenshot({ path: f, type: 'jpeg', quality: 85 }); console.log('ok', f);
    } else {
      const times = await p.evaluate(() => window.SCENES.map(s => s.start + s.d * 0.6));
      for (const [i, t] of times.entries()) { await p.evaluate(t => window.render(t), t); const f = path.join(dir, `c${String(i + 1).padStart(2, '0')}.jpg`); await p.screenshot({ path: f, type: 'jpeg', quality: 70 }); files.push(f); }
      await p.evaluate(() => window.showCover()); const fc = path.join(dir, 'c99_capa.jpg'); await p.screenshot({ path: fc, type: 'jpeg', quality: 70 }); files.push(fc);
      const cols = Math.ceil(files.length / 2);
      const args = ['-loglevel', 'error', '-y'];
      files.forEach(f => args.push('-i', f));
      while (files.length < cols * 2) { args.push('-f', 'lavfi', '-i', 'color=black:s=1080x1920:d=1'); files.push(null); }
      args.push('-filter_complex', `${files.map((_, i) => `[${i}]`).join('')}xstack=inputs=${files.length}:layout=${files.map((_, i) => `${(i % cols) ? Array.from({ length: i % cols }, () => 'w0').join('+') : '0'}_${Math.floor(i / cols) ? 'h0' : '0'}`).join('|')},scale=${cols * 300}:-1`, '-frames:v', '1', path.join(dir, 'folha.jpg'));
      execFileSync('ffmpeg', args); console.log('ok', path.join(dir, 'folha.jpg'));
    }
  }
  if (errs.length) console.log('ERROS NA PÁGINA:', errs);
  await b.close();
})();
