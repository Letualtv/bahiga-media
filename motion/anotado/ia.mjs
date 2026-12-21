// Pantallas de IA para historias y carruseles (21/12/2026): chat con respuestas automáticas, bandeja de correo
// clasificada, ticket leído, alerta de compra y resumen de llamada. Todas a 372 px de ancho, como las webs de piezas.mjs,
// para meterlas en movil(). Los nombres y datos son de ejemplo.
import { ESTADO } from './piezas.mjs';

// msgs: [lado 'c' (cliente) | 'b' (respuesta automática) | 'p' (persona del negocio), texto, hora]
export const CHAT = (nombre, msgs, { sub = 'en línea' } = {}) => `<div class="w chat">${ESTADO('#fff')}
<div class=ch-cab><i>${nombre.slice(0, 1)}</i><span><b>${nombre}</b><small>${sub}</small></span></div>
<div class=ch-in>${msgs.map(([l, t, h]) => `<div class="bb ${l}">${l === 'b' ? '<u>Respuesta automática</u>' : ''}${t}<em>${h}</em></div>`).join('')}</div></div>`;

// filas: [remitente, asunto, etiqueta, clase de color: urg|cli|pro|fac|spam]
export const CORREO = (filas) => `<div class="w mail">${ESTADO()}<h3>Recibidos</h3>
${filas.map(([r, a, e, c]) => `<div class=ml><i>${r.slice(0, 1)}</i><span><b>${r}</b><small>${a}</small></span><em class=${c}>${e}</em></div>`).join('')}</div>`;

// Ticket de papel y, al lado, los datos que se sacan de él.
export const TICKET = (lineas, total) => `<div class=tk><b>SUMINISTROS DEL SUR S.L.</b><small>B-14000000 · Priego de Córdoba</small><small>Fra. 2027/0113 · 08/01/2027</small><hr>
${lineas.map(([c, p]) => `<p><span>${c}</span><span>${p}</span></p>`).join('')}<hr><p class=tt><span>TOTAL</span><span>${total}</span></p></div>`;
export const DATOS = (filas, titulo = 'DATOS LEÍDOS') => `<div class=dt><small>${titulo}</small>${filas.map(([k, v, d]) => `<p class="${d ? 'duda' : ''}"><span>${k}</span><b>${v}</b></p>`).join('')}</div>`;

// filas: [producto, quedan, días hasta agotarse, pedir?]
export const STOCK = (filas) => `<div class="w stk">${ESTADO()}<h3>Almacén</h3><small class=sh>Según lo que vendes cada semana</small>
${filas.map(([p, q, d, x]) => `<div class="sk1 ${x ? 'pide' : ''}"><span><b>${p}</b><small>Quedan ${q} · ${d}</small></span>${x ? '<em>Pedir hoy</em>' : '<em class=ok>Bien</em>'}</div>`).join('')}</div>`;

// Tarjeta suelta (fuera del móvil) con el resumen de una llamada.
export const RESUMEN = (hora, lineas) => `<div class=rs><small>RESUMEN DE LLAMADA · ${hora}</small>${lineas.map((x) => `<p>${x}</p>`).join('')}</div>`;

export const CSS_IA = `
.chat{background:#EFE7DD;font-family:U,system-ui,sans-serif;min-height:880px}.chat .st{background:#1F2C33;color:#fff}
.ch-cab{display:flex;align-items:center;gap:10px;background:#1F2C33;color:#fff;padding:8px 14px 12px}.ch-cab i{width:36px;height:36px;border-radius:50%;background:#E8683C;color:#0F1C24;display:grid;place-items:center;font:600 16px U6;font-style:normal}
.ch-cab b{display:block;font:600 15px U6}.ch-cab small{font-size:11px;opacity:.7}
.ch-in{padding:14px 12px;display:flex;flex-direction:column;gap:8px}
.bb{max-width:78%;padding:7px 10px 16px;border-radius:10px;font-size:13.5px;line-height:1.35;color:#111;position:relative;box-shadow:0 1px 0 rgba(0,0,0,.12)}
.bb em{position:absolute;right:8px;bottom:3px;font-style:normal;font-size:9.5px;color:#7A8288}
.bb.c{align-self:flex-start;background:#fff;border-top-left-radius:2px}.bb.b,.bb.p{align-self:flex-end;background:#D9FDD3;border-top-right-radius:2px}
.bb u{display:block;text-decoration:none;font:600 9.5px U6;letter-spacing:.4px;text-transform:uppercase;color:#C2522B;margin-bottom:3px}
.mail{font-family:U,system-ui,sans-serif;background:#fff}.mail h3{margin:14px 18px 8px;font:700 28px U6;color:#111}
.ml{display:flex;align-items:center;gap:10px;padding:10px 16px;border-bottom:1px solid #EEE}.ml i{width:34px;height:34px;flex:none;border-radius:50%;background:#C9CDD2;color:#fff;display:grid;place-items:center;font:600 15px U6;font-style:normal}
.ml span{flex:1;min-width:0}.ml b{display:block;font:600 13.5px U6;color:#111}.ml small{display:block;font-size:11.5px;color:#6B7075;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ml em{font-style:normal;font:600 9.5px U6;letter-spacing:.3px;text-transform:uppercase;padding:4px 7px;border-radius:6px;white-space:nowrap}
.ml .urg{background:#E8683C;color:#0F1C24}.ml .cli{background:#DCEBFF;color:#1A4C8C}.ml .pro{background:#E6F4EA;color:#1E7E34}.ml .fac{background:#FFF1CC;color:#7A5A00}.ml .spam{background:#EEE;color:#8A8F93}
.tk{position:absolute;z-index:6;width:400px;background:#FFFDF8;color:#333;font:24px/1.35 "Courier New",monospace;padding:34px 30px 40px;box-shadow:0 40px 80px rgba(15,28,36,.35);
  -webkit-mask:linear-gradient(#000,#000) top/100% calc(100% - 14px) no-repeat,radial-gradient(10px at 50% 100%,#0000 98%,#000) bottom/24px 14px repeat-x}
.tk b{display:block;font-size:25px}.tk small{display:block;font-size:19px;color:#777}.tk hr{border:0;border-top:2px dashed #BBB;margin:16px 0}.tk p{display:flex;justify-content:space-between;margin:6px 0}.tk .tt{font-weight:700;font-size:27px}
.dt{position:absolute;z-index:8;width:470px;background:#0F1C24;color:#FAF8F5;border-radius:30px;padding:34px 38px;box-shadow:0 40px 80px rgba(15,28,36,.4)}
.dt small{display:block;font-family:M;font-size:19px;letter-spacing:2px;color:#F0A07E;margin-bottom:14px}.dt p{display:flex;justify-content:space-between;gap:20px;margin:0;padding:14px 0;border-bottom:1px solid #2A3A45;font-family:U;font-size:27px}.dt p:last-child{border:0}
.dt span{color:#A9B4BA}.dt b{font-family:U6;font-weight:400}.dt .duda b{color:#0F1C24;background:#F0A07E;padding:0 10px;border-radius:8px}
.stk{font-family:U,system-ui,sans-serif;background:#fff}.stk h3{margin:14px 18px 0;font:700 28px U6;color:#111}.stk .sh{display:block;margin:2px 18px 10px;font-size:11.5px;color:#6B7075}
.sk1{display:flex;align-items:center;gap:10px;padding:12px 16px;border-bottom:1px solid #EEE}.sk1 span{flex:1}.sk1 b{display:block;font:600 14px U6;color:#111}.sk1 small{font-size:11.5px;color:#6B7075}
.sk1 em{font-style:normal;font:600 10px U6;text-transform:uppercase;padding:5px 8px;border-radius:6px;background:#E8683C;color:#0F1C24}.sk1 em.ok{background:#E6F4EA;color:#1E7E34}.sk1.pide{background:#FFF4EE}
.rs{position:absolute;z-index:8;width:560px;background:#fff;color:#202124;border-radius:30px;padding:34px 40px;box-shadow:0 40px 80px rgba(15,28,36,.35);font-family:U}
.rs small{display:block;font-family:M;font-size:19px;letter-spacing:2px;color:#C2522B;margin-bottom:12px}.rs p{margin:0;padding:12px 0;border-bottom:1px solid #EEE8DF;font-size:29px;line-height:1.3}.rs p:last-child{border:0}
`;
