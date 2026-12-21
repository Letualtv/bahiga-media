// Historias fijas del plan del 22/12/2026 al 24/1/2027 (3 por semana, a las 14:30). 1080x1920, identidad obligatoria
// y un color por tipo: aviso = coral, novedad = tinta, consejo = hueso, oferta = coral claro. Una sola idea por historia.
// Uso: node motion/anotado/historias-mes.mjs  →  media/historias/<fecha>-<id>.jpg
import { mkdirSync } from 'node:fs';
import { chromium, RAIZ, arco, co, CSS, movil } from './piezas.mjs';
import { real, CSS_REAL } from './real.mjs';

export const HISTORIAS = [
  { f: '1222', id: 'horario-navidad', tipo: 'consejo', label: 'CONSEJO', t: 'Pon el horario de *Navidad* en Google.', sub: ['Ficha de Google → Editar perfil → Horario especial.', 'Marca el 24, el 25, el 31, el 1 y el 6.'], cta: 'Responde GOOGLE si te atascas' },
  { f: '1224', id: 'felices-fiestas', tipo: 'novedad', label: 'BAHIGA', t: 'Felices *fiestas.*', sub: ['A los comercios de Córdoba, que estos días no paran.'], cta: 'bahiga.es' },
  { f: '1226', id: 'fotos', tipo: 'consejo', label: 'CONSEJO', t: '¿Tu última foto es *de 2021?*', sub: ['Cuatro fotos nuevas bastan para que se vea que sigues abierto.'], movil: 'floristeria' },
  { f: '1229', id: 'precios-2027', tipo: 'consejo', label: 'CONSEJO', t: 'Revisa los precios *de 2027* en tu web.', sub: ['Un precio viejo en la web es una discusión en el mostrador.'], cta: 'Responde WEB si quieres ayuda' },
  { f: '1231', id: 'feliz-2027', tipo: 'novedad', label: 'BAHIGA', t: 'Feliz *2027.*', sub: ['Gracias a quien nos ha confiado su web este año.'], cta: 'bahiga.es' },
  { f: '0102', id: 'desde-390', tipo: 'oferta', label: 'PRECIOS', t: 'Una web *desde 390 €.*', sub: ['Con tu nombre, tus fotos y tus precios.', 'Dominio el primer año. Sin IVA.'], cta: 'Responde WEB' },
  { f: '0106', id: 'reyes', tipo: 'novedad', label: 'BAHIGA', t: 'Feliz día *de Reyes.*', sub: ['Que hoy toque descansar, que mañana empiezan las rebajas.'], cta: 'bahiga.es' },
  { f: '0107', id: 'panadera-rebajas', tipo: 'novedad', label: 'ESTA NOCHE', t: 'Nueva de *la panadera,* a las 21:00.', sub: ['Esta vez, una oferta de la web que nadie quitó.'], cta: 'Actívale la campanita' },
  { f: '0109', id: 'resenas', tipo: 'consejo', label: 'CONSEJO', t: 'Contesta *tus reseñas.*', sub: ['Quien va a ir lee también tu respuesta.', 'Las malas, primero.'], cta: 'Responde GOOGLE si te atascas' },
  { f: '0112', id: 'boton-llamar', tipo: 'consejo', label: 'CONSEJO', t: 'Botón de llamar, *arriba del todo.*', sub: ['Si hay que copiar el número, mucha gente no llama.'], movil: 'taller' },
  { f: '0114', id: 'llamada-google', tipo: 'aviso', label: 'AVISO', t: '¿Te llaman *«de Google»?*', sub: ['Cuelga. Tu ficha de Google es gratis.', 'Google no llama para cobrártela.'], cta: 'Responde GOOGLE si tienes dudas' },
  { f: '0116', id: 'muestra-taller', tipo: 'novedad', label: 'WEB DE MUESTRA', t: 'Una web *para tu taller.*', sub: ['Pruébala en bahiga.es/webs. Hay catorce sectores.'], movil: 'taller' },
  { f: '0119', id: 'copia-fuera', tipo: 'consejo', label: 'CONSEJO', t: 'La copia de tu web, *fuera del servidor.*', sub: ['Si se cae el servidor y la copia está dentro, se cae con él.'], cta: 'Responde WEB y te digo dónde está la tuya' },
  { f: '0121', id: 'panadera-resena', tipo: 'novedad', label: 'ESTA NOCHE', t: 'Nueva de *la panadera,* a las 21:00.', sub: ['Una reseña de hace diez meses que nadie contestó.'], cta: 'Actívale la campanita' },
  { f: '0123', id: 'muestras', tipo: 'novedad', label: 'WEB DE MUESTRA', t: '¿Está tu sector en *bahiga.es/webs?*', sub: ['Catorce webs de muestra para mirar desde el móvil.'], movil: 'estetica', cta: 'Responde WEB' },
];
const COLOR = { aviso: ['#E8683C', '#0F1C24', '#0F1C24'], novedad: ['#0F1C24', '#FAF8F5', '#E8683C'], consejo: ['#F3EFE9', '#0F1C24', '#E8683C'], oferta: ['#F0A07E', '#0F1C24', '#0F1C24'] };

const html = (h) => { const [fondo, tinta, acento] = COLOR[h.tipo]; return `<html><head><style>${CSS}${CSS_REAL}
body{height:1920px;background:${fondo};color:${tinta}}body:after{opacity:${h.tipo === 'novedad' ? .22 : .1}}
.m{top:150px}.lb{position:absolute;right:80px;top:166px;font-family:M;font-size:22px;letter-spacing:3px;color:${acento};z-index:20}
.t{top:330px;font-size:${h.movil ? 110 : 140}px;right:80px;line-height:.98}.t i{color:${acento}}
.s{position:absolute;left:80px;right:${h.movil ? 520 : 120}px;top:${h.movil ? 760 : 900}px;font-family:U;font-size:${h.movil ? 38 : 46}px;line-height:1.3;z-index:10}.s p{margin:0 0 18px}
.movil{left:520px;top:${h.movil ? 720 : 0}px;transform:rotate(3deg)}
.c{position:absolute;left:80px;top:1400px;z-index:12;font-size:38px;padding:22px 36px;border-radius:999px;background:${tinta};color:${fondo === '#0F1C24' ? '#0F1C24' : fondo};${fondo === '#0F1C24' ? 'background:#E8683C;' : ''}}
.web{position:absolute;left:80px;bottom:330px;font-family:M;font-size:22px;letter-spacing:3px;opacity:.6}
</style></head><body>
<div class=m>${arco(56, tinta)}Bahiga.</div><div class=lb>${h.label}</div>
<div class=t>${co(h.t)}</div><div class=s>${h.sub.map((x) => `<p>${x}</p>`).join('')}</div>
${h.movil ? movil(real(h.movil), { cls: 'real' }) : ''}${h.cta ? `<div class=c>${h.cta}</div>` : ''}<div class=web>BAHIGA.ES</div></body></html>`; };

if (import.meta.url === `file://${process.argv[1]}`) {
  mkdirSync(`${RAIZ}media/historias`, { recursive: true });
  const b = await chromium.launch();
  for (const h of HISTORIAS) {
    const pg = await b.newPage({ viewport: { width: 1080, height: 1920 } });
    await pg.setContent(html(h)); await pg.evaluate(() => document.fonts.ready);
    await pg.screenshot({ path: `${RAIZ}media/historias/${h.f}-${h.id}.jpg`, type: 'jpeg', quality: 92 }); await pg.close();
  }
  await b.close();
}
