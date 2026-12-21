// Carrusel guardable «Una reseña mala, contestada bien» (6/1/2027), en fondo hueso. Reseña y negocio inventados.
// Uso: node motion/anotado/resena-mala.mjs  →  media/0106-resena-mala-1.jpg … -7.jpg
import { render, FLECHA } from './piezas.mjs';

const estrellas = (n) => `<u>${'★'.repeat(n)}<s>${'★'.repeat(5 - n)}</s></u>`;
const RESENA = `<div class="rv"><small><i>M</i><span><b>Marta G.</b>Hace 2 días</span></small>${estrellas(1)}<p>Fui a recoger el coche a la hora que me dijeron y no estaba listo. Nadie me avisó. Una hora esperando.</p></div>`;
const resp = (txt, cls = '') => `<div class="rp ${cls}"><small>RESPUESTA DEL PROPIETARIO</small><p>${txt}</p></div>`;
const EXTRA = `
.num{top:176px}.t{top:240px}.hueso .num{color:#E8683C}.portada .t{top:176px}
.rv{position:absolute;left:80px;right:80px;background:#fff;color:#202124;font-family:Arial,sans-serif;border-radius:30px;padding:34px 40px;z-index:8;box-shadow:0 40px 80px rgba(15,28,36,.25);transform:rotate(-2deg)}
.rv small{display:flex;gap:16px;align-items:center}.rv small i{width:64px;height:64px;border-radius:50%;background:#7B61FF;color:#fff;font:normal 30px Arial;display:grid;place-items:center}.rv small b{display:block;font-size:30px;font-weight:400}.rv small span{font-size:22px;color:#70757A}
.rv u{display:block;text-decoration:none;color:#E0A23A;font-size:40px;letter-spacing:4px;margin:16px 0 8px}.rv u s{text-decoration:none;color:#DADCE0}.rv p{margin:0;font-size:38px;line-height:1.4}
.rp{position:absolute;left:150px;right:70px;background:#F1F3F4;color:#202124;font-family:Arial,sans-serif;border-radius:26px;padding:28px 34px;z-index:9;box-shadow:0 30px 60px rgba(15,28,36,.18);transform:rotate(1.5deg);border-left:8px solid #E8683C}
.rp small{display:block;font-family:M;font-size:18px;letter-spacing:2px;color:#70757A;margin-bottom:10px}.rp p{margin:0;font-size:38px;line-height:1.4}.rp mark{background:rgba(232,104,60,.25);color:inherit;border-radius:6px;box-shadow:0 0 0 4px rgba(232,104,60,.25)}
.rp.mal{border-left-color:#C5221F}.rp.mal p{color:#5F6368}
.portada .rv{top:520px}.rv.arriba{top:620px;transform:rotate(-2deg) scale(.8);transform-origin:0 0}
.r1{top:720px}.r-larga{top:880px}.r-larga p{font-size:32px}
.tache{position:absolute;right:70px;top:680px;z-index:12;font-family:M;font-size:22px;letter-spacing:2px;background:#C5221F;color:#fff;padding:10px 18px;border-radius:999px;transform:rotate(4deg)}
.dato{position:absolute;left:80px;top:560px;z-index:10}.dato b{display:block;font-family:DI;font-weight:400;font-size:240px;line-height:.85;color:#E8683C;letter-spacing:-8px}.dato span{display:block;font-size:34px;line-height:1.3;margin-top:16px;width:520px}
.chip.suelto{left:80px;bottom:150px;top:auto}
.dz{bottom:110px}.aviso{bottom:160px;color:#6B747C}
`;
const L = [
  { cls: 'hueso portada', t: 'Una reseña mala, *contestada bien.*',
    cuerpo: `${RESENA}<div class="aviso">Reseña y negocio inventados.</div><div class="dz">Desliza →</div>` },
  { cls: 'hueso', num: '01', t: 'Contesta *en dos días.*', n: 'La lee quien escribió y, sobre todo, quien está decidiendo si va.',
    cuerpo: `<div class=dato style="top:760px"><b>48 h</b><span>Una reseña sin respuesta parece un negocio al que le da igual.</span></div>` },
  { cls: 'hueso', num: '02', t: 'No *discutas.*', n: 'Aunque no tenga razón del todo. Discutir en público siempre sale mal.',
    cuerpo: `${resp('Eso no es así. Le dijimos que podía haber retraso y usted no llamó antes de venir.', 'mal r1')}<div class=tache>ASÍ NO</div>` },
  { cls: 'hueso', num: '03', t: 'Gracias y *el problema,* con nombre.', n: 'Que se vea que la has leído entera.',
    cuerpo: `${resp('Gracias por contarlo, Marta. <mark>Tenía que haber estado listo a la hora que le dijimos</mark> y además no le avisamos.', 'r1')}` },
  { cls: 'hueso', num: '04', t: 'Lo que *cambias.*', n: 'Una frase concreta vale más que un «lo sentimos mucho».',
    cuerpo: `${resp('Desde esta semana avisamos por WhatsApp <mark>en cuanto vemos que una reparación se va a retrasar.</mark>', 'r1')}` },
  { cls: 'hueso', num: '05', t: 'El resto, *fuera.*', n: 'Ofrece hablarlo por teléfono, no en Google.',
    cuerpo: `${RESENA.replace('class="rv"', 'class="rv arriba"')}${resp('Gracias por contarlo, Marta. Tenía que haber estado listo y no le avisamos. Desde esta semana avisamos por WhatsApp si hay retraso. <mark>Si quiere, llámenos al 957 00 00 00 y lo hablamos.</mark>', 'r-larga')}` },
  { cls: 'coral', t: '¿Tienes una *sin contestar?*',
    cuerpo: `<div class="gs">Escribe GOOGLE en comentarios y te ayudamos a responderla, y a tener la ficha al día.</div><div class="cta">Comenta GOOGLE</div>` },
];
await render('0106-resena-mala', L, EXTRA);
