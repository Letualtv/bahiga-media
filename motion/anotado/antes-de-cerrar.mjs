// Carrusel guardable «Antes de cerrar el año, revisa esto en tu web» (23/12/2026), en fondo hueso.
// Uso: node motion/anotado/antes-de-cerrar.mjs  →  media/1223-antes-de-cerrar-1.jpg … -7.jpg
import { render, movil, BIEN, FLECHA } from './piezas.mjs';
import { real, barra, CSS_REAL } from './real.mjs';

const lista = ['El horario de festivos', 'El teléfono, a un toque', 'Los precios de 2027', 'Las fotos de este año', 'La última copia'];
const EXTRA = `${CSS_REAL}
.sub{position:absolute;left:80px;top:520px;width:360px;font-family:U;font-size:32px;line-height:1.32;color:#3A4A54;z-index:10}
.ok{position:absolute;left:80px;top:690px;z-index:12;display:flex;flex-direction:column;gap:22px}
.ok div{display:flex;align-items:center;gap:16px;background:#0F1C24;color:#FAF8F5;font-size:28px;padding:12px 26px 12px 12px;border-radius:999px;width:max-content;box-shadow:0 14px 30px rgba(15,28,36,.25)}
.ok b{width:46px;height:46px;border-radius:50%;background:#E8683C;color:#0F1C24;display:grid;place-items:center;font-family:DI;font-weight:400;font-size:28px}
.guarda{position:absolute;left:80px;bottom:112px;font-family:M;font-size:22px;letter-spacing:2px;color:#E8683C;z-index:12}
.m-p{left:520px;top:480px;transform:rotate(4deg)}.portada .t{top:176px;font-size:100px;right:90px}.m-d{left:500px;top:500px;transform:rotate(3deg)}
.num{top:176px}.t{top:240px}.hueso .num{color:#E8683C}
.n{width:400px}
/* tarjetas de Google */
.g{position:absolute;background:#fff;color:#202124;font-family:Arial,sans-serif;border-radius:30px;padding:34px 38px;z-index:8;box-shadow:0 40px 80px rgba(15,28,36,.28)}
.g small{display:flex;align-items:center;gap:10px;font-family:M;font-size:19px;letter-spacing:2px;color:#70757A;margin-bottom:16px}.g small i{width:20px;height:20px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:#EA4335}
.g strong{display:block;font-size:46px;font-weight:400}.g p{margin:14px 0 0;font-size:36px}.g em{font-style:normal}.g .mal{color:#C5221F;background:rgba(232,104,60,.22);box-shadow:0 0 0 6px rgba(232,104,60,.22);border-radius:6px}
.g .bien{color:#1E7E34}
.g1{left:70px;top:520px;width:680px;transform:rotate(-3deg)}.g2{right:60px;top:860px;width:680px;transform:rotate(2deg)}
.tagx{position:absolute;z-index:9;font-family:M;font-size:20px;letter-spacing:2px;text-transform:uppercase;padding:8px 16px;border-radius:999px}
.tagx.a{left:90px;top:480px;background:#0F1C24;color:#F0A07E}.tagx.b{right:80px;top:820px;background:#E8683C;color:#0F1C24}
.ruta{position:absolute;left:80px;bottom:120px;font-family:M;font-size:24px;line-height:1.5;color:#3A4A54;z-index:10}
/* precios */
.lp{position:absolute;left:80px;right:420px;top:700px;background:#fff;border-radius:30px;padding:20px 36px;z-index:8;box-shadow:0 40px 80px rgba(15,28,36,.25);transform:rotate(-2deg)}
.lp div{display:flex;justify-content:space-between;align-items:baseline;padding:20px 0;border-bottom:2px solid #EEE8DF;font-size:32px}.lp div:last-child{border:0}
.lp s{color:#A3A9AE;font-size:28px;margin-right:14px}.lp b{font-family:D;font-weight:400;font-size:44px;color:#E8683C}
.lp small{display:block;font-family:M;font-size:19px;letter-spacing:2px;color:#70757A;padding-top:12px}
.chip.lado{position:absolute;right:70px;top:1110px;transform:rotate(3deg);white-space:normal;width:330px;font-size:26px;line-height:1.25}
/* copia */
.cp{position:absolute;left:80px;right:80px;top:640px;background:#0F1C24;color:#FAF8F5;border-radius:34px;padding:40px 44px;z-index:8;box-shadow:0 40px 80px rgba(15,28,36,.3);transform:rotate(-2deg)}
.cp small{display:block;font-family:M;font-size:20px;letter-spacing:2px;color:#A9B4BA;margin-bottom:22px}
.cp div{display:flex;justify-content:space-between;align-items:center;padding:20px 0;border-bottom:1px solid #2A3A45;font-size:32px}.cp div:last-child{border:0}
.cp em{font-style:normal;font-family:M;font-size:26px;padding:6px 14px;border-radius:999px}.cp .r{background:rgba(229,53,43,.18);color:#FF8A80}.cp .v{background:rgba(46,125,79,.25);color:#8FD3A8}
.pregunta{position:absolute;left:80px;right:80px;bottom:110px;font-family:D;font-size:46px;line-height:1.1;z-index:10}.pregunta i{font-family:DI;font-style:normal;color:#E8683C}
/* toque */
.toque2{position:absolute;left:250px;top:1000px;z-index:15}
`;
const L = [
  { cls: 'hueso portada', t: 'Antes de cerrar el año, *revisa esto* en tu web.',
    cuerpo: `<div class=sub>Cinco cosas que se miran en diez minutos.</div>
      <div class=ok>${lista.map((x, i) => `<div><b>${i + 1}</b>${x}</div>`).join('')}</div>
      ${movil(real('taller'), { cls: 'real m-p', extra: barra('taller') })}<div class=guarda>GUÁRDALO PARA ENERO →</div>` },
  { cls: 'hueso', num: '01', t: 'El horario *de festivos.*',
    cuerpo: `<div class="tagx a">Así lo ve tu cliente</div><div class="g g1"><small><i></i>GOOGLE · EJEMPLO</small><strong>Taller La Rampa</strong><p>Jueves 25 de diciembre: <em class=mal>Abierto</em></p></div>
      <div class="tagx b">Así debería verlo</div><div class="g g2"><small><i></i>GOOGLE · EJEMPLO</small><strong>Taller La Rampa</strong><p>Jueves 25 de diciembre: <em class=bien>Cerrado</em></p></div>
      <div class=ruta>Ficha de Google → Editar perfil → Horario especial.<br>Pon el 24, el 25, el 31, el 1 y el 6.</div>` },
  { cls: 'hueso', num: '02', t: 'El teléfono, *a un toque.*', n: 'Si hay que copiar el número para llamarte, mucha gente no llama.',
    cuerpo: `${movil(BIEN, { cls: 'm-d', url: 'panaderialamiga.example' })}${FLECHA('M10 30 C 80 0, 170 40, 214 100', 'left:330px;top:960px;width:240px;height:120px')}
      <div class="chip suelto" style="left:80px;top:1110px"><b>✓</b>Botón de llamar, arriba</div>` },
  { cls: 'hueso', num: '03', t: 'Los precios *de 2027.*', n: 'Un precio viejo en la web es una discusión en el mostrador.',
    cuerpo: `<div class=lp><small>CARTA DE SERVICIOS · EJEMPLO</small><div><span>Corte</span><span><s>14 €</s><b>15 €</b></span></div><div><span>Corte y barba</span><span><s>20 €</s><b>22 €</b></span></div><div><span>Afeitado</span><span><s>12 €</s><b>13 €</b></span></div></div>
      <div class="chip lado"><b>!</b>Y el PDF de la carta, si lo tienes colgado</div>` },
  { cls: 'hueso', num: '04', t: 'Las fotos *de este año.*', n: 'Si la última foto es de 2021, el cliente piensa que has cerrado.',
    cuerpo: `${movil(real('floristeria'), { cls: 'real m-d' })}<div class="chip suelto" style="left:80px;top:1080px"><b>4</b>fotos nuevas bastan</div>` },
  { cls: 'hueso', num: '05', t: 'La última *copia.*', n: 'Si mañana la web se rompe, ¿desde cuándo la recuperas?',
    cuerpo: `<div class=cp><small>COPIAS DE SEGURIDAD · EJEMPLO</small><div><span>Web de la clínica</span><em class=r>hace 214 días</em></div><div><span>Web del taller</span><em class=v>hoy, 4:00</em></div><div><span>Tienda online</span><em class=r>nunca</em></div></div>
      <div class=pregunta>Pregunta a quien te lleva la web <i>cuándo fue la última.</i></div>` },
  { cls: 'coral', t: 'Guárdalo y *revísalo en enero.*',
    cuerpo: `<div class="gs">Si alguna no sabes cambiarla, escribe WEB en comentarios y te digo cómo, sin compromiso.</div><div class="cta">Comenta WEB</div>` },
];
await render('1223-antes-de-cerrar', L, EXTRA);
