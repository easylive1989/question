import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import fs from 'fs';
const tl = JSON.parse(fs.readFileSync('src/timeline.json'));
const which = process.argv[2] ? process.argv[2].split(',') : null;
const serveUrl = await bundle({entryPoint: 'src/index.ts'});
const B = '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome';
const comp = await selectComposition({serveUrl, id: 'Main', browserExecutable: B});
for (const s of tl.segments) {
  if (which && !which.includes(s.id)) continue;
  const fr = Math.round((s.end - 0.6) * 30);
  await renderStill({serveUrl, composition: comp, frame: fr, output: `out/st/${s.id}.png`, scale: 0.4, browserExecutable: B});
  console.log(s.id);
}
