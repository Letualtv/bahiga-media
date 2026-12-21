// Reel con cara (21/12/2026): el vídeo de Antonio grabado con el móvil de fondo y, encima, la identidad de Bahiga:
// marca, ubicación, subtítulos palabra a palabra (la palabra clave en coral) y tarjetas anotadas que saltan y se van.
// El contenido va en reelcara/<id>.json. Las capas se dibujan como fotogramas PNG transparentes y ffmpeg las pone
// sobre el vídeo con su propio sonido. Todo el texto dentro de la zona segura (250..1570 px).
// Uso: node motion/anotado/reelcara.mjs reelcara/1222-presentacion.json [--muestra] [--hoja]
//   --muestra  sin vídeo todavía: fondo gris con una silueta, para revisar tiempos y tarjetas.
//   --hoja     solo unos fotogramas sueltos en media/<id>-hoja-N.jpg.
import { readFileSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { chromium, RAIZ, arco, CSS, movil } from './piezas.mjs';
import { real, barra, CSS_REAL } from './real.mjs';

const ruta = process.argv.slice(2).find((a) => !a.startsWith('--'));
if (!ruta) { console.error('Falta el guion: node motion/anotado/reelcara.mjs reelcara/<id>.json'); process.exit(1); }
const G = JSON.parse(readFileSync(new URL(ruta, import.meta.url), 'utf8'));
const MUESTRA = process.argv.includes('--muestra'), HOJA = process.argv.includes('--hoja');
const FPS = 30, VIDEO = G.video && `${RAIZ}${G.video}`;
if (!MUESTRA && !existsSync(VIDEO)) { console.error(`No encuentro el vídeo ${G.video}. Usa --muestra para probar sin él.`); process.exit(1); }
const DUR = G.duracion || (MUESTRA ? 28 : +execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 "${VIDEO}"`).toString());

const co = (s) => s.replace(/\*(.+?)\*/g, '<i>$1</i>');
const tarjeta = (k, i) => {
  if (k.tipo === 'ficha') return `<div class="tj ficha" id=k${i}><small>TU FICHA DE GOOGLE · EJEMPLO</small><b>${k.nombre}</b><p>${co(k.linea).replace(/<i>/g, '<em>').replace(/<\/i>/g, '</em>')}</p></div>`;
  if (k.tipo === 'precio') return `<div class="tj precio" id=k${i}><small>Desde</small><b>${k.valor}</b><span>${k.sub}</span></div>`;
  if (k.tipo === 'muestra') return `<div class="tj muestra" id=k${i}>${movil(real(k.sector), { cls: 'real', extra: existsSync(new URL(`./capturas/${k.sector}-barra.jpg`, import.meta.url)) ? barra(k.sector) : '' })}<span class=et>WEB DE MUESTRA</span></div>`;
  return `<div class="tj nota" id=k${i}>${co(k.texto)}</div>`;
};
const html = `<html><head><style>${CSS}${CSS_REAL}
html,body{background:transparent}
body{width:1080px;height:1920px;background:${MUESTRA ? 'radial-gradient(700px 900px at 50% 46%,#5B6168 0%,#2A2F33 70%)' : 'transparent'}}
body:after{display:none}
.velo{position:absolute;inset:0;z-index:1;background:linear-gradient(180deg,rgba(15,28,36,.7) 0%,rgba(15,28,36,0) 20%,rgba(15,28,36,0) 56%,rgba(15,28,36,.82) 86%)}
.sil{position:absolute;left:50%;top:560px;width:620px;margin-left:-310px;opacity:.55}
.m{top:150px}.ubi{position:absolute;left:80px;top:280px;font-family:M;font-size:20px;letter-spacing:3px;color:#F0A07E;z-index:20}
.sub{position:absolute;left:70px;right:70px;top:1250px;z-index:20;font-family:U6;font-size:72px;line-height:1.12;color:#FAF8F5;text-shadow:0 4px 24px rgba(0,0,0,.6)}
.sub span{display:inline-block}.sub i{font-style:normal;color:#0F1C24;background:#E8683C;padding:0 14px;border-radius:12px}
.tj{position:absolute;z-index:18;opacity:0}
.ficha{right:60px;top:520px;white-space:nowrap;background:#fff;border-radius:34px;padding:30px 32px;color:#202124;font-family:Arial,sans-serif;box-shadow:0 40px 80px rgba(0,0,0,.55)}
.ficha small{display:block;font-family:M;font-size:18px;letter-spacing:2px;color:#70757A;margin-bottom:12px}.ficha b{display:block;font-size:36px;font-weight:400}.ficha p{margin:10px 0 0;font-size:30px}
.ficha em{font-style:normal;color:#1E7E34;background:rgba(46,125,79,.16);box-shadow:0 0 0 6px rgba(46,125,79,.16);border-radius:6px}
.precio{left:80px;top:520px;background:#FAF8F5;color:#0F1C24;border-radius:44px;padding:40px 50px 44px;box-shadow:0 40px 80px rgba(0,0,0,.55)}
.precio small{font-family:M;font-size:24px;letter-spacing:3px;text-transform:uppercase;color:#8A8F93}.precio b{display:block;font-family:D;font-weight:400;font-size:220px;line-height:.9;letter-spacing:-6px;color:#E8683C}.precio span{display:block;font-size:32px;line-height:1.3;margin-top:16px;max-width:520px}
.muestra{left:0;top:0;width:1080px;height:1920px}.muestra .movil{left:620px;top:430px;transform:scale(.62);transform-origin:50% 0}
.muestra .et{position:absolute;left:720px;top:400px;font-family:M;font-size:20px;letter-spacing:3px;background:#E8683C;color:#0F1C24;padding:8px 16px;border-radius:999px;z-index:9}
.nota{left:80px;top:560px;max-width:700px;background:#FAF8F5;color:#0F1C24;font-size:44px;line-height:1.2;padding:26px 34px;border-radius:30px;box-shadow:0 30px 60px rgba(0,0,0,.5)}.nota i{font-style:normal;color:#E8683C}.nota small{display:block;font-family:M;font-size:18px;letter-spacing:2px;color:#8A8F93;margin-top:8px}
.cta{left:auto;right:70px;bottom:auto;top:1480px;opacity:0;z-index:22;background:#E8683C;color:#0F1C24;font-size:40px;padding:20px 40px}
</style></head><body>
${MUESTRA ? '<svg class=sil viewBox="0 0 200 260"><circle cx="100" cy="70" r="52" fill="#8B9197"/><path d="M10 260 C 14 170, 50 140, 100 140 C 150 140, 186 170, 190 260 Z" fill="#8B9197"/></svg>' : ''}
<div class=velo></div><div class=m>${arco(56, '#FAF8F5')}Bahiga.</div><div class=ubi>${G.ubicacion || 'PRIEGO DE CÓRDOBA'}</div>
<div class=sub id=sb></div>${(G.tarjetas || []).map(tarjeta).join('')}${G.cta ? `<div class=cta id=cta>${G.cta.texto}</div>` : ''}
<script>
const F=${JSON.stringify(G.frases)},K=${JSON.stringify(G.tarjetas || [])},CTA=${JSON.stringify(G.cta || null)},DUR=${DUR};
const $=(i)=>document.getElementById(i),cl=(x)=>Math.max(0,Math.min(1,x)),P=(t,a,d)=>cl((t-a)/d),out=(x)=>1-Math.pow(1-x,3),back=(x)=>{const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
// Cada frase se parte en palabras; las palabras entre *asteriscos* van juntas en el resaltado coral.
const frases=F.map((f,i)=>{const fin=f.b??(F[i+1]?F[i+1].a-.1:DUR-.2);const trozos=[];f.texto.split(/(\\*[^*]+\\*)/).forEach((x)=>{if(!x)return;if(x.startsWith('*'))trozos.push({w:x.slice(1,-1),c:1});else x.split(/\\s+/).forEach((w)=>w&&trozos.push({w,c:0}))});
  const ritmo=f.ritmo||Math.min(.38,(fin-f.a)*.8/trozos.length);return{a:f.a,fin,trozos,ritmo}});
let actual=-1;const sb=$('sb');
window.seek=(t)=>{const i=frases.findIndex((f)=>t>=f.a&&t<f.fin);
  if(i!==actual){actual=i;sb.innerHTML=i<0?'':frases[i].trozos.map((x)=>x.c?'<i>'+x.w+'</i>':'<span>'+x.w+'</span>').join(' ')}
  if(i>=0){const f=frases[i];[...sb.children].forEach((el,j)=>{const p=P(t,f.a+j*f.ritmo,.16);el.style.opacity=.15+.85*p;el.style.transform='translateY('+(1-out(p))*16+'px)'});sb.style.opacity=1-P(t,f.fin-.12,.12)}
  K.forEach((k,j)=>{const el=$('k'+j),e=P(t,k.a,.45),s=P(t,k.b,.3),r=k.giro??(j%2?-3:3);el.style.opacity=e&&s<1?1:0;el.style.transform='translateX('+(s*s*1100)+'px) rotate('+r+'deg) scale('+(e?back(e):0)+')'});
  if(CTA){const c=P(t,CTA.a,.45);$('cta').style.opacity=c?1:0;$('cta').style.transform='rotate(-3deg) scale('+(c?back(c):0)+')'}};
</script></body></html>`;

mkdirSync(`${RAIZ}media`, { recursive: true });
const tmp = `${RAIZ}motion/anotado/.fotogramas`;
rmSync(tmp, { recursive: true, force: true }); mkdirSync(tmp, { recursive: true });
const b = await chromium.launch();
const pg = await b.newPage({ viewport: { width: 1080, height: 1920 } });
await pg.setContent(html); await pg.evaluate(() => document.fonts.ready);
if (HOJA) {
  const ts = [...G.frases.map((f) => f.a + 1.2), ...(G.tarjetas || []).map((k) => k.a + 1), ...(G.cta ? [G.cta.a + 1] : [])].sort((x, y) => x - y);
  for (const [i, t] of ts.entries()) { await pg.evaluate((t) => window.seek(t), t); await pg.screenshot({ path: `${RAIZ}media/${G.id}-hoja-${i + 1}.jpg`, type: 'jpeg', quality: 85 }); }
} else {
  const n = Math.round(DUR * FPS);
  for (let i = 0; i < n; i++) { await pg.evaluate((t) => window.seek(t), i / FPS); await pg.screenshot({ path: `${tmp}/f${String(i).padStart(4, '0')}.png`, omitBackground: !MUESTRA }); }
  const salida = `${RAIZ}media/${G.id}${MUESTRA ? '-muestra' : ''}.mp4`;
  if (MUESTRA) execSync(`ffmpeg -y -loglevel error -framerate ${FPS} -i ${tmp}/f%04d.png -c:v libx264 -pix_fmt yuv420p -crf 20 -movflags +faststart "${salida}"`);
  else execSync(`ffmpeg -y -loglevel error -i "${VIDEO}" -framerate ${FPS} -i ${tmp}/f%04d.png -filter_complex "[0:v]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=${FPS},setsar=1[v];[v][1:v]overlay=0:0:shortest=1,format=yuv420p[o];[0:a]loudnorm=I=-16:TP=-1.5[a]" -map "[o]" -map "[a]" -c:v libx264 -crf 19 -preset slow -c:a aac -b:a 160k -movflags +faststart "${salida}"`);
  console.log(salida);
}
await b.close();
rmSync(tmp, { recursive: true, force: true });
