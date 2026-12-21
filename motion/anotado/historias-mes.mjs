// Historias fijas del plan del 22/12/2026 al 24/1/2027 (casi una diaria, a las 14:30; Antonio, 21/12). 1080x1920, identidad obligatoria
// y un color por tipo: aviso = coral, novedad = tinta, consejo = hueso, oferta = coral claro. Una sola idea por historia.
// Uso: node motion/anotado/historias-mes.mjs  →  media/historias/<fecha>-<id>.jpg
import { mkdirSync, readFileSync } from 'node:fs';
import { chromium, RAIZ, arco, co, CSS, movil, LLAMADAS } from './piezas.mjs';
import { CHAT, CORREO, STOCK, CSS_IA } from './ia.mjs';
import { real, CSS_REAL } from './real.mjs';

export const HISTORIAS = [
  { f: '1222', id: 'horario-navidad', tipo: 'consejo', label: 'CONSEJO', t: 'Pon el horario de *Navidad* en Google.', sub: ['Ficha de Google → Editar perfil → Horario especial.', 'Marca el 24, el 25, el 31, el 1 y el 6.'], cta: 'Responde GOOGLE si te atascas' },
  { f: '1223', id: 'whatsapp-fiestas', tipo: 'novedad', label: 'IA', t: '¿Quién contesta tu WhatsApp *estas fiestas?*', sub: ['Un chatbot contesta horarios, pedidos y reservas mientras tú cierras.', 'Ya tenemos más de 20 funcionando.'], pant: CHAT('Panadería La Amiga', [['c', '¿Abrís el 24 por la tarde?', '22:31'], ['b', 'El 24 abrimos de 8:00 a 14:00. ¿Te guardo algo?', '22:31'], ['c', 'Un roscón mediano', '22:32'], ['b', 'Apuntado a tu nombre para el 24 a las 10:00.', '22:32']]), cta: 'Responde IA' },
  { f: '1224', id: 'felices-fiestas', tipo: 'novedad', foto: 'barrio-villa', label: 'DESDE PRIEGO', t: 'Feliz *Navidad.*', sub: ['A los comercios que estos días abren antes, cierran después y envuelven regalos hasta el último minuto.', 'Gracias por fiaros de nosotros este año.'], firma: 'Antonio, de Bahiga' },
  { f: '1226', id: 'fotos', tipo: 'consejo', label: 'CONSEJO', t: '¿Tu última foto es *de 2021?*', sub: ['Cuatro fotos nuevas bastan para que se vea que sigues abierto.'], movil: 'floristeria' },
  { f: '1227', id: 'desde-priego', tipo: 'novedad', foto: 'villa-plaza', pos: '55% center', label: 'DESDE PRIEGO', t: 'IA hecha *en Priego.*', sub: ['Chatbots, agentes de voz y automatizaciones para negocios de toda la provincia.', 'Si tienes uno cerca, escríbeme y lo vemos.'], cta: 'Responde IA' },
  { f: '1228', id: 'cuenta-llamadas', tipo: 'consejo', label: 'CONSEJO', t: 'Cuenta las llamadas *que pierdes* esta semana.', sub: ['Mira las perdidas del móvil cada noche.', 'Si pasan de tres al día, hablamos.'], pant: LLAMADAS([['Desconocido', '10:12', 1], ['Desconocido', '10:47', 1], ['María', '11:30', 0], ['Desconocido', '12:05', 1], ['Desconocido', '13:58', 1], ['Pepe', '17:20', 0], ['Desconocido', '20:41', 1]]), cta: 'Responde IA' },
  { f: '1229', id: 'precios-2027', tipo: 'consejo', label: 'CONSEJO', t: 'Revisa los precios *de 2027* en tu web.', sub: ['Un precio viejo en la web es una discusión en el mostrador.'], cta: 'Responde WEB si quieres ayuda' },
  { f: '1230', id: 'resumen-ia', tipo: 'novedad', label: 'ESTA NOCHE', t: 'Lo que la IA *ya hace* por nuestros clientes.', sub: ['Chatbots, llamadas, correo y facturas. Con números de verdad.', 'A las 21:00 en el perfil.'] },
  { f: '1231', id: 'feliz-2027', tipo: 'novedad', foto: 'adarve-casas', pos: '62% center', label: 'DESDE PRIEGO', t: 'Feliz *2027.*', sub: ['Este año hemos puesto a trabajar más de 20 chatbots y agentes de IA en negocios como el tuyo.', 'Gracias a cada cliente que nos ha dejado entrar en su día a día.'], firma: 'Antonio, desde Priego' },
  { f: '0102', id: '200-llamadas', tipo: 'oferta', label: 'IA', t: '200 llamadas al día *sin coger el teléfono.*', sub: ['Las que atienden entre todos nuestros agentes de IA.', 'Esta noche te cuento cómo, a las 21:00.'] },
  { f: '0104', id: 'quita-navidad', tipo: 'consejo', label: 'CONSEJO', t: 'Quita el horario *de Navidad.*', sub: ['Si en Google sigue el «cerrado» de las fiestas, hoy pierdes clientes.'], cta: 'Responde GOOGLE si te atascas' },
  { f: '0105', id: 'tarea-repites', tipo: 'consejo', label: 'IA', t: '¿Qué tarea *repites cada día?*', sub: ['Apúntala esta semana.', 'Si siempre se hace igual, casi seguro que se puede automatizar.'], cta: 'Responde IA' },
  { f: '0106', id: 'reyes', tipo: 'novedad', foto: 'fuente-rey', label: 'DESDE PRIEGO', t: 'Feliz día *de Reyes.*', sub: ['Hoy toca roscón y descanso.', 'Mañana, a por las rebajas.'], firma: 'Antonio, desde Priego' },
  { f: '0107', id: 'panadera-rebajas', tipo: 'novedad', label: 'ESTA NOCHE', t: 'Nueva de *la panadera,* a las 21:00.', sub: ['Esta vez, una oferta de la web que nadie quitó.'], cta: 'Actívale la campanita' },
  { f: '0108', id: 'correos-para-nada', tipo: 'consejo', label: 'IA', t: '¿Cuántos correos *abres para nada?*', sub: ['Una IA los ordena antes de que los abras.', 'Ya lo hace con más de 300 al día.'], pant: CORREO([['Carmen Ruiz', 'Avería, ¿podéis venir hoy?', 'Urgente', 'urg'], ['Banco', 'Tu extracto', 'Banco', 'spam'], ['Hnos. Pérez', 'Presupuesto cocina', 'Cliente', 'cli'], ['Suministros del Sur', 'Factura 2027/0113', 'Factura', 'fac'], ['Ofertas Ya', '¡Solo hoy!', 'Publicidad', 'spam'], ['Saneamientos Sur', 'Tarifa 2027', 'Proveedor', 'pro']]) },
  { f: '0109', id: 'resenas', tipo: 'consejo', label: 'CONSEJO', t: 'Contesta *tus reseñas.*', sub: ['Quien va a ir lee también tu respuesta.', 'Las malas, primero.'], cta: 'Responde GOOGLE si te atascas' },
  { f: '0111', id: 'chatbot-pedidos', tipo: 'novedad', label: 'IA', t: '«¿Dónde está *mi pedido?*»', sub: ['Conectamos el chatbot a tu ERP o tu CRM y contesta con el dato real.'], pant: CHAT('Tienda Moda Sur', [['c', 'Hola, ¿dónde está mi pedido 4512?', '19:05'], ['b', 'Salió ayer de Priego con Seur. Te llega mañana antes de las 14:00.', '19:05'], ['c', 'Genial, gracias', '19:06']]), cta: 'Responde IA' },
  { f: '0112', id: 'boton-llamar', tipo: 'consejo', label: 'CONSEJO', t: 'Botón de llamar, *arriba del todo.*', sub: ['Si hay que copiar el número, mucha gente no llama.'], movil: 'taller' },
  { f: '0113', id: 'resenas-compradas', tipo: 'aviso', label: 'AVISO', t: '¿Te ofrecen *reseñas de cinco estrellas?*', sub: ['Google las borra y puede suspender tu ficha.'], cta: 'Responde GOOGLE si tienes dudas' },
  { f: '0114', id: 'llamada-google', tipo: 'aviso', label: 'AVISO', t: '¿Te llaman *«de Google»?*', sub: ['Cuelga. Tu ficha de Google es gratis.', 'Google no llama para cobrártela.'], cta: 'Responde GOOGLE si tienes dudas' },
  { f: '0115', id: 'foto-ticket', tipo: 'consejo', label: 'IA', t: 'Haz una foto al ticket. *La IA lo apunta.*', sub: ['Proveedor, fecha, base, IVA y total, directos a tu programa.', 'Lo dudoso te lo marca para que lo revises.'], cta: 'Responde IA' },
  { f: '0116', id: 'muestra-taller', tipo: 'novedad', label: 'WEB DE MUESTRA', t: 'Una web *para tu taller.*', sub: ['Pruébala en bahiga.es/webs. Hay catorce sectores.'], movil: 'taller' },
  { f: '0118', id: 'telefono-22h', tipo: 'novedad', label: 'IA', t: '¿Tu negocio coge el teléfono *a las 22:00?*', sub: ['Un agente de voz atiende, toma la cita y te deja el resumen.'], pant: LLAMADAS([['Agente · cita pedida', '21:02', 0], ['Agente · horario', '21:36', 0], ['Agente · pedido', '22:10', 0], ['Agente · precio', '22:48', 0]]), cta: 'Responde IA' },
  { f: '0119', id: 'copia-fuera', tipo: 'consejo', label: 'CONSEJO', t: 'La copia de tu web, *fuera del servidor.*', sub: ['Si se cae el servidor y la copia está dentro, se cae con él.'], cta: 'Responde WEB y te digo dónde está la tuya' },
  { f: '0120', id: 'por-donde-empiezo', tipo: 'consejo', label: 'IA', t: '¿Por dónde empiezo *con la IA?*', sub: ['Por la tarea que más odias de tu semana.', 'Cuéntamela y te digo si tiene arreglo.'], cta: 'Responde IA' },
  { f: '0121', id: 'panadera-resena', tipo: 'novedad', label: 'ESTA NOCHE', t: 'Nueva de *la panadera,* a las 21:00.', sub: ['Una reseña de hace diez meses que nadie contestó.'], cta: 'Actívale la campanita' },
  { f: '0122', id: 'se-acaba', tipo: 'consejo', label: 'IA', t: '¿Se te acaba *siempre lo mismo?*', sub: ['La IA mira lo que vendes y te avisa antes de que falte.'], pant: STOCK([['Harina de fuerza', '6 sacos', 'se acaba el jueves', 1], ['Aceite de oliva', '40 l', 'para 3 semanas', 0], ['Mantequilla', '8 kg', 'se acaba el sábado', 1], ['Levadura', '3 kg', 'para 10 días', 0]]), cta: 'Responde IA' },
  { f: '0123', id: 'muestras', tipo: 'novedad', label: 'WEB DE MUESTRA', t: '¿Está tu sector en *bahiga.es/webs?*', sub: ['Catorce webs de muestra para mirar desde el móvil.'], movil: 'estetica', cta: 'Responde WEB' },
];
const FOTO = (n) => `data:image/jpeg;base64,${readFileSync(new URL(`img/priego/${n}.jpg`, import.meta.url)).toString('base64')}`;
const COLOR = { aviso: ['#E8683C', '#0F1C24', '#0F1C24'], novedad: ['#0F1C24', '#FAF8F5', '#E8683C'], consejo: ['#F3EFE9', '#0F1C24', '#E8683C'], oferta: ['#F0A07E', '#0F1C24', '#0F1C24'] };

const html = (h) => { const [fondo, tinta, acento] = COLOR[h.tipo]; return `<html><head><style>${CSS}${CSS_REAL}${CSS_IA}
body{height:1920px;background:${h.foto ? `linear-gradient(180deg,rgba(15,28,36,.85) 0%,rgba(15,28,36,.3) 26%,rgba(15,28,36,.2) 44%,rgba(15,28,36,.88) 60%,rgba(15,28,36,.96) 100%),url(${FOTO(h.foto)}) ${h.pos || 'center'}/cover` : fondo};color:${tinta}}
.foto .s{top:1060px;right:100px;text-shadow:0 2px 12px rgba(0,0,0,.4)}.foto .t{text-shadow:0 4px 30px rgba(0,0,0,.35)}.foto .firma{top:1420px}.foto .c{top:1420px}
.cred{position:absolute;right:60px;bottom:250px;font-family:M;font-size:17px;letter-spacing:1px;opacity:.7;z-index:12}body:after{opacity:${h.tipo === 'novedad' ? .22 : .1}}
.m{top:150px}.lb{position:absolute;right:80px;top:166px;font-family:M;font-size:22px;letter-spacing:3px;color:${acento};z-index:20}
.t{top:330px;font-size:${h.movil || h.pant ? 110 : 140}px;right:80px;line-height:.98}.t i{color:${acento}}
.s{position:absolute;left:80px;right:${h.pant ? 570 : h.movil ? 520 : 120}px;top:${h.movil || h.pant ? 760 : 900}px;font-family:U;font-size:${h.movil || h.pant ? 38 : 46}px;line-height:1.3;z-index:10}.s p{margin:0 0 18px}
.movil{left:520px;top:${h.movil || h.pant ? 720 : 0}px;transform:rotate(3deg)}
.c{position:absolute;left:80px;top:1400px;z-index:12;font-size:38px;padding:22px 36px;border-radius:999px;background:${tinta};color:${fondo === '#0F1C24' ? '#0F1C24' : fondo};${fondo === '#0F1C24' ? 'background:#E8683C;' : ''}}
.firma{position:absolute;left:80px;top:1400px;font-family:DI;font-size:64px;color:${acento};z-index:12}.movil .url{display:none}
.web{position:absolute;left:80px;bottom:330px;font-family:M;font-size:22px;letter-spacing:3px;opacity:.6}
</style></head><body class="${h.foto ? 'foto' : ''}">
<div class=m>${arco(56, tinta)}Bahiga.</div><div class=lb>${h.label}</div>
<div class=t>${co(h.t)}</div><div class=s>${h.sub.map((x) => `<p>${x}</p>`).join('')}</div>
${h.movil ? movil(real(h.movil), { cls: 'real' }) : h.pant ? movil(h.pant) : ''}${h.firma ? `<div class=firma>${h.firma}</div>` : ''}${h.cta ? `<div class=c>${h.cta}</div>` : ''}${h.foto ? `<div class=cred>Foto: Konrad Hädener · CC BY 2.0</div>` : ''}<div class=web>BAHIGA.ES</div></body></html>`; };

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
