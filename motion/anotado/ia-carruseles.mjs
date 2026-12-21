// Carruseles de IA del plan de enero (21/12/2026), en fondo hueso. Uno por servicio de la web: chatbots, agentes de voz,
// documentos, correo y compra. Uso: node motion/anotado/ia-carruseles.mjs [id ...]  →  media/<id>-1.jpg …
import { render, movil, LLAMADAS, FLECHA } from './piezas.mjs';
import { CHAT, CORREO, TICKET, DATOS, STOCK, RESUMEN, CSS_IA } from './ia.mjs';

const EXTRA = `${CSS_IA}
.m-d{left:500px;top:470px;transform:rotate(3deg)}.m-i{left:470px;top:470px;transform:rotate(-3deg)}.m-p{left:500px;top:500px;transform:rotate(4deg)}
.n{width:380px}.movil .url{display:none}
.lista{position:absolute;left:80px;top:700px;z-index:12;display:flex;flex-direction:column;gap:20px}
.lista div{display:flex;align-items:center;gap:16px;background:#0F1C24;color:#FAF8F5;font-size:28px;padding:12px 26px 12px 12px;border-radius:999px;width:max-content;box-shadow:0 14px 30px rgba(15,28,36,.25)}
.lista b{width:46px;height:46px;border-radius:50%;background:#E8683C;color:#0F1C24;display:grid;place-items:center;font-family:DI;font-weight:400;font-size:28px}
.guarda{position:absolute;left:80px;bottom:112px;font-family:M;font-size:22px;letter-spacing:2px;color:#E8683C;z-index:12}
.nota{position:absolute;left:80px;width:400px;bottom:120px;font-family:M;font-size:23px;line-height:1.5;color:#3A4A54;z-index:10}
.chip.s{position:absolute;z-index:15;font-size:26px;padding:14px 26px;white-space:normal;max-width:430px;line-height:1.25}
.dato .t{top:560px;font-size:96px}.dato .num{top:176px}.gran{position:absolute;left:70px;top:190px;font-family:DI;font-size:330px;line-height:1;color:#E8683C;letter-spacing:-10px;z-index:9}.dato .n{width:auto;right:120px;font-size:36px;color:#C9D1D5}
.cierre .n{width:auto;right:120px;font-size:44px;line-height:1.34}.cierre .cta{bottom:170px}
`;

// Lámina con un dato real de Bahiga (Antonio, 21/12/2026).
const prueba = (gran, t, n) => ({ cls: 'dato', t, n, cuerpo: `<div class=gran>${gran}</div>` });
const cierre = (t, gs, cta) => ({ cls: 'coral cierre', t, n: gs, cuerpo: `<div class=cta>${cta}</div>` });

const C = {
  // Miércoles 30/12/2026 · resumen del año con datos reales (formato de recapitulación de fin de año)
  '1230-ia-2026': [
    { cls: 'hueso portada', t: 'Lo que la IA *ya hace* por nuestros clientes.',
      cuerpo: `<div class=n style="top:560px">Resumen de 2026 en Bahiga. Sin promesas: lo que está funcionando hoy.</div>
      <div class=lista style="top:700px">${['Chatbots y agentes de voz', 'Llamadas atendidas', 'Correo clasificado', 'Facturas y compras', 'Conectado a tu ERP y CRM'].map((x, i) => `<div><b>${i + 1}</b>${x}</div>`).join('')}</div><div class=guarda>DESLIZA →</div>` },
    prueba('+20', 'Chatbots y agentes *de IA en marcha.*', 'En WhatsApp, en el chat de la web y al teléfono. Contestan, consultan pedidos y gestionan citas sin que nadie intervenga.'),
    prueba('200', 'Llamadas al día *atendidas por IA.*', 'Más o menos, entre todos. Cada una con su resumen por escrito.'),
    prueba('300', 'Correos al día, *cada uno en su sitio.*', 'En empresas de hasta 90 trabajadores. Lo urgente avisa; el resto espera ordenado.'),
    prueba('0', 'Facturas *tecleadas a mano.*', 'La IA las lee y las pasa al programa. La compra se prepara sola según lo que se vende.'),
    prueba('API', 'Conectado a *lo que ya usas.*', 'Por API y MCP a los ERP y CRM de cada cliente. No hace falta cambiar de programa.'),
    cierre('¿Qué quieres *quitarte de encima* en 2027?', 'Dímelo en un comentario y te digo si se puede automatizar.', 'Comenta IA'),
  ],
  // Sábado 26/12/2026 · chatbot de WhatsApp
  '1226-chatbot': [
    { cls: 'hueso portada', t: 'Lo que te escriben *cuando ya has cerrado.*',
      cuerpo: `<div class=n style="top:560px">Un chatbot contesta con los datos de tu negocio. Tú duermes.</div>
      ${movil(CHAT('Clínica Fisio Centro', [['c', '¿Mañana tenéis hueco por la tarde?', '23:14'], ['b', 'Sí: a las 17:00 y a las 18:30. ¿Te reservo una?', '23:14'], ['c', 'La de las 18:30', '23:15'], ['b', 'Hecho. Te llega un recordatorio mañana a las 12:00.', '23:15']], { sub: 'Responde al momento' }), { cls: 'm-d' })}
      <div class=guarda>DESLIZA →</div>` },
    { cls: 'hueso', num: '01', t: 'Las mismas *cinco preguntas.*', n: 'Cada día, varias veces. Y casi siempre cuando estás atendiendo.',
      cuerpo: `<div class=lista style="top:760px">${['¿A qué hora abrís?', '¿Cuánto cuesta?', '¿Tenéis cita hoy?', '¿Dónde estáis?', '¿Aceptáis tarjeta?'].map((x, i) => `<div><b>${i + 1}</b>${x}</div>`).join('')}</div>` },
    { cls: 'hueso', num: '02', t: 'Contesta *con tus datos.*', n: 'Tus horarios, tus precios y tu agenda. Si hace falta, conectado a tu ERP o tu CRM. No se inventa nada.',
      cuerpo: `${movil(CHAT('Taller La Rampa', [['c', '¿Cuánto cuesta un cambio de aceite?', '09:02'], ['b', 'Desde 65 € con filtro incluido. Depende del coche: ¿qué modelo tienes?', '09:02'], ['c', 'Un Ibiza de 2018', '09:03'], ['b', 'Para ese son 72 €. Hay hueco el jueves a las 9:00.', '09:03']]), { cls: 'm-d' })}
      <div class="chip s" style="left:70px;top:1060px;transform:rotate(-2deg)"><b>✓</b>Precio sacado de tu tarifa</div>` },
    { cls: 'hueso', num: '03', t: 'Si no lo sabe, *te avisa.*', n: 'Lo raro, las quejas o lo que no tiene claro te llega a ti, con la conversación entera.',
      cuerpo: `${movil(CHAT('Floristería Jara', [['c', '¿Podéis hacer un ramo para un entierro en Carcabuey mañana a las 8?', '21:40'], ['b', 'Eso lo tiene que confirmar Ana. Le paso tu mensaje y te escribe a primera hora.', '21:40'], ['p', 'Buenos días. Sí llegamos: a las 7:30 está allí.', '08:05']]), { cls: 'm-d' })}
      ${FLECHA('M10 100 C 70 20, 160 20, 220 70', 'left:300px;top:1010px;width:240px;height:120px')}<div class="chip s" style="left:70px;top:1130px;transform:rotate(-2deg)"><b>→</b>Pasa a una persona</div>` },
    { cls: 'hueso', num: '04', t: 'Tú lo lees todo *y lo corriges.*', n: 'Ves cada conversación en un panel. Si una respuesta no te gusta, la cambias y aprende.',
      cuerpo: `${DATOS([['Conversaciones', '37'], ['Resueltas solas', '31'], ['Pasadas a ti', '6'], ['Respuestas corregidas', '1']], 'PANEL · HOY · EJEMPLO').replace('class=dt', 'class=dt style="left:470px;top:700px;width:530px;transform:rotate(3deg)"')}<div class=nota>Funciona en WhatsApp, Telegram y el chat de tu web.<br>Contesta en el idioma en que le escriben.</div>` },
    prueba('+20', 'Chatbots y agentes *ya funcionando.*', 'Los hemos montado en Bahiga y están conectados por API y MCP a los ERP y CRM de nuestros clientes: consultan pedidos, citas y reservas sin que nadie intervenga.'),
    cierre('¿Cuántos mensajes *contestas igual* cada día?', 'Cuéntamelo y te digo si un chatbot te ahorra tiempo o no te compensa.', 'Comenta IA'),
  ],
  // Sábado 2/1/2027 · agente de voz
  '0102-agente-voz': [
    { cls: 'hueso portada', t: '¿Quién coge el teléfono *mientras atiendes?*',
      cuerpo: `<div class=n style="top:560px">Cada llamada perdida es alguien que llama al siguiente de Google.</div>
      ${movil(LLAMADAS([['Desconocido', '10:12', 1], ['Desconocido', '10:47', 1], ['María (proveedor)', '11:30', 0], ['Desconocido', '12:05', 1], ['Desconocido', '13:58', 1], ['Pepe', '17:20', 0], ['Desconocido', '20:41', 1]]), { cls: 'm-d' })}
      <div class=guarda>DESLIZA →</div>` },
    { cls: 'hueso', num: '01', t: 'Contesta *a cualquier hora.*', n: 'En hora punta, en la comida y cuando ya has cerrado.',
      cuerpo: `${movil(LLAMADAS([['Agente · cita pedida', '10:12', 0], ['Agente · precio', '10:47', 0], ['María (proveedor)', '11:30', 0], ['Agente · horario', '12:05', 0], ['Agente · cita pedida', '13:58', 0], ['Pepe', '17:20', 0], ['Agente · pedido', '20:41', 0]]), { cls: 'm-d' })}
      <div class="chip s" style="left:70px;top:1000px;transform:rotate(-2deg)"><b>0</b>llamadas perdidas</div>` },
    { cls: 'hueso', num: '02', t: 'Toma la cita *o el pedido.*', n: 'Durante la llamada, con tu agenda y tu carta. Una voz natural, no un menú de «pulse 1».',
      cuerpo: `${RESUMEN('13:58', ['Lucía Ortega pide cita para un cambio de ruedas.', 'Jueves 8 a las 10:00. Anotado en la agenda.', 'Coche: León de 2020. Quiere presupuesto antes.'])}`.replace('class=rs', 'class=rs style="left:420px;top:720px;width:580px;transform:rotate(3deg)"') },
    { cls: 'hueso', num: '03', t: 'Te deja *todo por escrito.*', n: 'Un resumen de cada llamada: quién era, qué quería y qué se le dijo.',
      cuerpo: `${RESUMEN('20:41', ['Paco Serrano pide 2 kg de magdalenas para el sábado.', 'Recoge a las 9:30. Pagará en tienda.', 'Pregunta si hay sin azúcar: pendiente de confirmar.'])}`.replace('class=rs', 'class=rs style="left:420px;top:720px;width:580px;transform:rotate(-2deg)"') },
    { cls: 'hueso', num: '04', t: 'No se inventa *precios ni horarios.*', n: 'Solo responde con lo que tú le das. Si no lo sabe, te pasa la llamada o toma nota para que llames tú.',
      cuerpo: `${RESUMEN('17:05', ['Pregunta si hacéis la ITV.', 'No está en tu información: no ha contestado por su cuenta.', 'Ha tomado nota para que le llames tú.'])}`.replace('class=rs', 'class=rs style="left:420px;top:760px;width:580px;transform:rotate(3deg)"') + `<div class=nota>Encaja en clínicas, talleres, restaurantes, inmobiliarias y cualquier negocio que pierde llamadas.</div>` },
    prueba('200', 'Llamadas al día, *sin coger el teléfono.*', 'Más o menos las que atienden entre todos los agentes de IA que tenemos en marcha. Con agenda y reservas cuando el negocio lo necesita.'),
    cierre('¿Cuántas llamadas *pierdes* a la semana?', 'Si no lo sabes, mira hoy las perdidas del móvil. Te ayudo a echar la cuenta.', 'Comenta IA'),
  ],
  // Miércoles 6/1/2027 · facturas y documentos
  '0106-facturas': [
    { cls: 'hueso portada', t: 'Las facturas del mes, *sin teclearlas.*',
      cuerpo: `<div class=n style="top:560px">La IA lee la factura, saca los datos y los pasa a tu programa.</div>
      ${TICKET([['Cemento cola 25 kg x10', '84,00'], ['Azulejo 30x60 (m²) x22', '371,80'], ['Portes', '25,00']], '581,77 €').replace('class=tk', 'class=tk style="left:80px;top:720px;transform:rotate(-4deg)"')}
      ${DATOS([['Proveedor', 'Suministros del Sur'], ['Fecha', '08/01/2027'], ['Base', '480,80 €'], ['IVA', '100,97 €'], ['Total', '581,77 €']]).replace('class=dt', 'class=dt style="left:530px;top:840px;transform:rotate(3deg)"')}
      ${FLECHA('M10 60 C 80 10, 150 10, 220 50', 'left:400px;top:700px;width:200px;height:100px')}` },
    { cls: 'hueso', num: '01', t: 'Le llega *como te llega a ti.*', n: 'Una foto del ticket, un PDF en el correo o el escáner de la oficina.',
      cuerpo: `<div class=lista style="top:760px">${['Foto desde el móvil', 'Adjunto en el correo', 'Escáner de la oficina'].map((x, i) => `<div><b>${i + 1}</b>${x}</div>`).join('')}</div>` },
    { cls: 'hueso', num: '02', t: 'Saca *los datos que importan.*', n: 'Proveedor, NIF, fecha, base, IVA y total. También albaranes y contratos.',
      cuerpo: `${DATOS([['Proveedor', 'Suministros del Sur'], ['NIF', 'B-14000000'], ['Nº factura', '2027/0113'], ['Fecha', '08/01/2027'], ['Base', '480,80 €'], ['IVA 21 %', '100,97 €'], ['Total', '581,77 €']]).replace('class=dt', 'class=dt style="left:460px;top:640px;width:540px;transform:rotate(3deg)"')}` },
    { cls: 'hueso', num: '03', t: 'Lo dudoso *lo miras tú.*', n: 'Si un dato no se lee bien, no se lo inventa: te lo marca para que lo revises.',
      cuerpo: `${DATOS([['Proveedor', 'Gasóleos Rute'], ['Fecha', '12/01/2027'], ['Base', '¿73,55 €?', 1], ['Total', '89,00 €']], 'REVISAR · 1 DATO').replace('class=dt', 'class=dt style="left:460px;top:700px;width:540px;transform:rotate(-2deg)"')}
      <div class="chip s" style="left:70px;top:1110px;transform:rotate(-2deg)"><b>!</b>Ticket arrugado</div>` },
    { cls: 'hueso', num: '04', t: 'Archivado *y en tu programa.*', n: 'Cada factura en su carpeta y sus datos en tu programa de facturación o en la hoja de tu gestoría.',
      cuerpo: `${DATOS([['Carpeta', 'Proveedores / 2027 / 01'], ['Programa', 'Factura registrada'], ['Gestoría', 'Copia enviada']], 'ARCHIVADO').replace('class=dt', 'class=dt style="left:440px;top:720px;width:560px;transform:rotate(3deg)"')}<div class=nota>Lo que llevaba una mañana de teclear pasa a ser una revisión de diez minutos.</div>` },
    prueba('Ya', 'Funcionando *en empresas reales.*', 'Facturas de proveedores leídas, archivadas y pasadas al programa sin teclear una sola.'),
    cierre('¿Cuántas facturas *tecleas* al mes?', 'Si son más de veinte, merece la pena mirarlo. Te digo cómo quedaría con las tuyas.', 'Comenta IA'),
  ],
  // Miércoles 13/1/2027 · correo clasificado
  '0113-correo': [
    { cls: 'hueso portada', t: 'Tu correo, *ordenado antes de abrirlo.*',
      cuerpo: `<div class=n style="top:560px">La IA lee cada correo que entra, lo etiqueta y te avisa solo de lo urgente.</div>
      ${movil(CORREO([['Carmen Ruiz', 'Se me ha roto la caldera y tengo niños, ¿podéis venir hoy?', 'Urgente', 'urg'], ['Banco', 'Tu extracto de diciembre', 'Banco', 'spam'], ['Hnos. Pérez', 'Presupuesto reforma cocina', 'Cliente', 'cli'], ['Suministros del Sur', 'Factura 2027/0113', 'Factura', 'fac'], ['Ofertas Ya', '¡Solo hoy! 70 % en...', 'Publicidad', 'spam'], ['Saneamientos Sur', 'Nueva tarifa 2027', 'Proveedor', 'pro'], ['Luis Gámiz', '¿Hacéis instalaciones en Almedinilla?', 'Cliente', 'cli']]), { cls: 'm-d' })}
      <div class=guarda>DESLIZA →</div>` },
    { cls: 'hueso', num: '01', t: 'Lo urgente, *al móvil.*', n: 'Un aviso cuando entra algo que no puede esperar. El resto, cuando tú quieras.',
      cuerpo: `<div class="rs" style="left:420px;top:700px;width:580px;transform:rotate(3deg)"><small>AVISO · 09:12</small><p><b>Urgente:</b> Carmen Ruiz, avería de caldera con niños en casa. Pide visita hoy.</p><p>Teléfono en la firma: 6XX XXX XXX</p></div>` },
    { cls: 'hueso', num: '02', t: 'Cada correo *en su carpeta.*', n: 'Clientes, proveedores, facturas, banco y publicidad. Sin reglas que tengas que escribir tú.',
      cuerpo: `<div class=lista style="top:760px">${['Clientes', 'Proveedores', 'Facturas', 'Banco', 'Publicidad'].map((x, i) => `<div><b>${i + 1}</b>${x}</div>`).join('')}</div>` },
    { cls: 'hueso', num: '03', t: 'Las facturas, *a contabilidad.*', n: 'Las que llegan adjuntas se leen solas y van a tu programa o a tu gestoría.',
      cuerpo: `${DATOS([['De', 'Suministros del Sur'], ['Adjunto', 'factura-0113.pdf'], ['Total', '581,77 €'], ['Enviada a', 'Gestoría']], 'FACTURA DETECTADA').replace('class=dt', 'class=dt style="left:460px;top:700px;width:540px;transform:rotate(-2deg)"')}` },
    { cls: 'hueso', num: '04', t: 'Y te deja *la respuesta escrita.*', n: 'Para las preguntas de siempre, un borrador listo. Tú lo lees y le das a enviar.',
      cuerpo: `<div class=rs style="left:420px;top:720px;width:580px;transform:rotate(-2deg)"><small>BORRADOR · PARA LUIS GÁMIZ</small><p>Hola, Luis: sí, trabajamos en Almedinilla. ¿Te viene bien que pasemos el martes por la mañana a verlo?</p><p style="font-family:M;font-size:20px;color:#C2522B">ENVIAR · EDITAR</p></div><div class=nota>Nada sale sin que tú lo apruebes.</div>` },
    prueba('300', 'Correos al día, *ordenados solos.*', 'Ya funciona en empresas de hasta 90 trabajadores que reciben más de 300 correos diarios.'),
    cierre('¿Cuánto rato *se te va en el correo?*', 'Cuéntame qué te entra cada día y te digo qué parte se puede ordenar sola.', 'Comenta IA'),
  ],
  // Miércoles 20/1/2027 · compra inteligente
  '0120-compra': [
    { cls: 'hueso portada', t: 'Que te avise *antes de que falte.*',
      cuerpo: `<div class=n style="top:560px">La IA mira lo que vendes y te dice qué pedir y cuándo.</div>
      ${movil(STOCK([['Harina de fuerza', '6 sacos', 'se acaba el jueves', 1], ['Aceite de oliva', '40 l', 'para 3 semanas', 0], ['Azúcar', '12 kg', 'para 2 semanas', 0], ['Mantequilla', '8 kg', 'se acaba el sábado', 1], ['Levadura', '3 kg', 'para 10 días', 0], ['Cajas de cartón', '50 ud.', 'para 1 mes', 0]]), { cls: 'm-d' })}
      <div class=guarda>DESLIZA →</div>` },
    { cls: 'hueso', num: '01', t: 'Aprende *de tus ventas.*', n: 'Lo que sale cada semana, lo que se dispara en fiestas y lo que no se mueve.',
      cuerpo: `<div class=lista style="top:760px">${['Ventas de cada semana', 'Fiestas y temporadas', 'Lo que tarda cada proveedor'].map((x, i) => `<div><b>${i + 1}</b>${x}</div>`).join('')}</div>` },
    { cls: 'hueso', num: '02', t: 'Te prepara *el pedido.*', n: 'Con cantidades y proveedor. Tú lo revisas y lo mandas.',
      cuerpo: `${DATOS([['Proveedor', 'Harinas Hnos. Ruiz'], ['Harina de fuerza', '20 sacos'], ['Mantequilla', '15 kg'], ['Entrega', 'miércoles 27']], 'PEDIDO PROPUESTO').replace('class=dt', 'class=dt style="left:460px;top:700px;width:540px;transform:rotate(3deg)"')}` },
    { cls: 'hueso', num: '03', t: 'Ni falta *ni sobra.*', n: 'Menos «se nos ha acabado» y menos género caducado en el almacén.',
      cuerpo: `${DATOS([['Pedidos urgentes', '0'], ['Género caducado', '−60 %'], ['Pedidos preparados', '4']], 'ESTE MES · EJEMPLO').replace('class=dt', 'class=dt style="left:460px;top:720px;width:540px;transform:rotate(3deg)"')}<div class=nota>Se conecta con tu programa de ventas o con la hoja donde ya lo apuntas.</div>` },
    prueba('Ya', 'Funcionando *en empresas reales.*', 'Compra inteligente conectada al programa de ventas de nuestros clientes.'),
    cierre('¿Qué se te acaba *siempre en el peor momento?*', 'Cuéntamelo y te digo si se puede prever con lo que ya apuntas.', 'Comenta IA'),
  ],
};

const ids = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(C);
for (const id of ids) await render(id, C[id], EXTRA);
