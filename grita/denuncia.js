/* Cuestionario, formato de denuncia popular y aviso de privacidad.
   EJEMPLO pendiente de revisión legal. Fuentes consultadas el 22 dic 2026:
   - Ley para la Protección del Ambiente Natural y el Desarrollo Sustentable del Estado de Puebla, arts. 129 y 199 a 205 (copia con reformas a oct 2022).
   - LGEEPA, arts. 121 y 189 a 192 (última reforma DOF 19-01-2026).
   - Ficha SMADSOT-80059-S, Ventanilla Digital de Puebla (actualizada 01/01/2026).
   - LFPDPPP, arts. 7, 8, 15 a 17, 28, 31, 35, 36 y 40 (última reforma DOF 14-11-2025). */
const FICHA='https://ventanilla.puebla.gob.mx/web/fichaAsunto.do?opcion=0&asas_ide_asu=1827&ruta=%2Fweb%2FasuntosMasUsuales.do%3Fopcion%3D0%21periodo%3D0';
const DESTINO={
  smadsot:{corto:'SMADSOT · Puebla',n:'Secretaría de Medio Ambiente, Desarrollo Sustentable y Ordenamiento Territorial del Estado de Puebla',dom:'Lateral Recta a Cholula Km. 5.5, No. 2401, San Andrés Cholula, Puebla, C.P. 72810'},
  profepa:{corto:'PROFEPA · federal',n:'Procuraduría Federal de Protección al Ambiente',dom:''}};
const SALE=['Tubo','Canal o zanja','Barranca','Drenaje','Pipa o camión','No se ve de dónde'];
const DESDE=['Es la primera vez que lo veo','Días','Semanas','Meses','Más de un año','No lo sé'];
const FREC=['Una sola vez','A veces','Casi diario','Todo el tiempo','No lo sé'];
const AFECTA=['Peces o animales muertos','Mal olor en casas','Molestias en la salud de vecinos','Daño a cultivos o ganado','Agua turbia río abajo','No he visto daños'];
const DETALLE={
  descarga:[['color','Color del agua'],['olor','Olor']],espuma:[['color','Color del agua o la espuma'],['olor','Olor']],
  basura:[['residuo','Qué residuos se ven'],['cantidad','Cantidad aproximada']],quema:[['residuo','Qué se está quemando'],['olor','Humo y olor']],otra:[]};

function den(folio){
  const r=S.regs.find(x=>x.folio===folio);if(!r)return null;
  S.denuncias=S.denuncias||{};
  if(!S.denuncias[folio]){const d=S.datos||{};
    S.denuncias[folio]={nombre:d.nombre||'',tel:d.tel||'',correo:d.correo||'',domicilio:d.domicilio||'',municipio:d.municipio||'',cp:d.cp||'',rep:'',
      hechos:r.nota||'',sale:'',desde:'',frec:'',afecta:[],lugar:'',localidad:'',munHechos:'',edoHechos:r.tramo==='tep'?'Tlaxcala':'Puebla',
      fuente:'',sabe:'',testigos:'',reserva:false,motivo:'',destino:r.tramo==='tep'?'profepa':'smadsot'}}
  return {r,d:S.denuncias[folio]};
}
function faltaDen(d){const f=[],v=x=>String(x||'').trim();
  if(v(d.nombre).length<5)f.push('Tu nombre completo');
  if(!v(d.domicilio)||!v(d.municipio))f.push('Tu domicilio y municipio');
  if(!v(d.tel)&&!v(d.correo))f.push('Un teléfono o correo');
  if(v(d.hechos).length<20)f.push('La descripción de los hechos');
  if(!v(d.lugar)||!v(d.munHechos))f.push('El lugar y municipio de los hechos');
  if(d.reserva&&!v(d.motivo))f.push('El motivo para reservar tu identidad');
  return f}

function denuncias(){
  const rs=(S.regs||[]).filter(r=>!esFuga(r)).slice().sort((a,b)=>b.ts-a.ts);
  return `<div class="cu">${cabeza('Denuncias formales','#yo')}
  <p>Elige uno de tus registros. La app llena el formato con la foto, la fecha, el lugar y tu descripción; tú completas lo que falte.</p>
  ${rs.length?`<div class="box lista" style="padding:0 16px">${rs.map(r=>{const d=(S.denuncias||{})[r.folio],ok=d&&!faltaDen(d).length;return `<button class="fila" data-go="#${ok?'formato':'cuestionario'}/${r.folio}"><div class="foto" style="width:48px;height:48px;flex:none"><img alt="" src="${fsrc(r.foto,r.tipo)}"></div><div style="flex:1;min-width:0"><b>${r.folio}</b><div class="peq mut">${fecha(r.ts)} · ${TIPOS[r.tipo].n}</div></div><span class="chip ${ok?'o':d?'a':'g'}">${ok?'Lista':d?'Incompleta':'Sin empezar'}</span></button>`}).join('')}</div>`
  :`<div class="vacio box"><span class="circ">${ic('file','g')}</span><b>Primero registra lo que viste</b><span class="peq mut">Con tu registro se llena el formato.</span><button class="btn pri mini" data-act="registrar">${ic('camera')}Registrar</button></div>`}
  ${comoPresentar()}</div>`;
}
const comoPresentar=()=>`<div class="box"><h2 class="h2">Cómo se presenta en Puebla</h2><ol style="margin:8px 0 0 20px;display:flex;flex-direction:column;gap:8px">
  <li>Imprime el formato, revísalo y fírmalo. Lleva una copia para tu acuse.</li>
  <li>Entrégalo en Oficialía de Partes de la SMADSOT: ${DESTINO.smadsot.dom}. Lunes a viernes, 9:00 a 15:00. Es gratis.</li>
  <li>También puedes denunciar por teléfono: <a href="tel:+522222736800" style="color:var(--rio);font-weight:700">222 273 6800</a>, extensiones 1164 y 1166. Después tienes <b>3 días hábiles</b> para ratificarla por escrito, con identificación oficial.</li></ol>
  <p class="peq mut" style="margin-top:12px">Si el asunto es federal, la autoridad estatal debe enviarlo a la PROFEPA. Datos de la ficha oficial del trámite, actualizada el 1 de enero de 2026; confírmalos antes de ir.</p>
  <a class="btn sec mini" style="margin-top:12px" href="${FICHA}" target="_blank" rel="noopener">${ic('link')}Ver la ficha oficial</a></div>`;

function cuestionario(folio){
  const x=den(folio);if(!x)return denuncias();const {r,d}=x,f=faltaDen(d);
  const t=(k,l,o='')=>`<label class="campo">${l}<input type="text" data-q="${k}" value="${esc(d[k])}" ${o}></label>`;
  const chips=(k,ops,multi)=>`<div style="display:flex;flex-wrap:wrap;gap:8px" role="group">${ops.map(o=>{const on=multi?d[k].includes(o):d[k]===o;return `<button class="btn mini ${on?'rio':'sec'}" style="padding:0 12px" aria-pressed="${on}" data-act="${multi?'qVarios':'qUno'}" data-v="${folio}|${k}|${o}">${o}</button>`}).join('')}</div>`;
  const preg=(l,c)=>`<div style="display:flex;flex-direction:column;gap:8px"><b class="peq">${l}</b>${c}</div>`;
  const sec=(n,l,c)=>`<section class="box" style="display:flex;flex-direction:column;gap:16px"><h2 class="h2">${n}. ${l}</h2>${c}</section>`;
  return `<div class="cu" data-den="${folio}">${cabeza('Datos para tu denuncia','#denuncias',`<span class="peq mut">${folio}</span>`)}
  <div class="aviso r">${ic('shield')}<span>Lo que escribas aquí no se publica. En esta versión de prueba se guarda solo en tu teléfono.</span></div>
  ${sec(1,'Quién denuncia',`<p class="peq mut" style="margin-top:-8px">La ley pide nombre y domicilio. Con solo un alias no se puede presentar una denuncia formal.</p>
    ${t('nombre','Nombre completo','autocomplete="name"')}
    ${t('rep','Organización que representas (opcional)')}
    ${t('domicilio','Domicilio: calle, número y colonia','autocomplete="street-address"')}
    <div style="display:grid;grid-template-columns:2fr 1fr;gap:8px">${t('municipio','Municipio y estado')}${t('cp','C.P.','inputmode="numeric" maxlength="5"')}</div>
    ${t('tel','Teléfono','inputmode="tel" autocomplete="tel" maxlength="15"')}${t('correo','Correo','inputmode="email" autocomplete="email"')}`)}
  ${sec(2,'Qué pasó',`<label class="campo">Hechos<textarea data-q="hechos" maxlength="1200" rows="5">${esc(d.hechos)}</textarea></label>
    ${['descarga','espuma'].includes(r.tipo)?preg('¿De dónde sale?',chips('sale',SALE)):''}
    ${DETALLE[r.tipo].map(([k,l])=>t(k,l+' (opcional)')).join('')}
    ${preg('¿Desde cuándo pasa?',chips('desde',DESDE))}${preg('¿Qué tan seguido?',chips('frec',FREC))}${preg('¿Qué daños has visto?',chips('afecta',AFECTA,1))}`)}
  ${sec(3,'Dónde',`<p class="peq mut" style="margin-top:-8px">Ya tenemos las coordenadas: ${r.lat.toFixed(5)}, ${r.lng.toFixed(5)}${r.ej?' (de ejemplo)':''}.</p>
    ${t('lugar','Calle, puente o referencia para llegar')}${t('localidad','Colonia o localidad (opcional)')}${t('munHechos','Municipio')}
    ${preg('Estado',chips('edoHechos',['Puebla','Tlaxcala']))}
    ${d.edoHechos==='Tlaxcala'?`<div class="aviso a">${ic('alert')}<span>La SMADSOT solo atiende Puebla. Para un punto en Tlaxcala, dirige este formato a la PROFEPA o pregunta a la línea directa.</span></div>`:''}`)}
  ${sec(4,'Presunto responsable',`${preg('¿Tienes datos de quién podría ser?',chips('sabe',['No lo sé','Tengo algunos datos']))}
    ${d.sabe==='Tengo algunos datos'?`<label class="campo">Datos para identificarlo<textarea data-q="fuente" maxlength="500" placeholder="Nombre visible, giro, dirección, color del portón, número económico del camión…">${esc(d.fuente)}</textarea></label><p class="peq mut">Escribe solo lo que te consta. La autoridad determina si hay responsabilidad.</p>`:'<p class="peq mut">No es indispensable: basta con ubicar de dónde sale la contaminación.</p>'}`)}
  ${sec(5,'Pruebas',`<div style="display:flex;gap:8px">${fotosDe(r).map(p=>`<div class="foto" style="width:64px;height:64px"><img alt="Foto anexa" src="${fsrc(p.src,r.tipo)}"></div>`).join('')}</div><p class="peq mut">Se ${fotosDe(r).length>1?'anexan tus '+fotosDe(r).length+' fotos':'anexa tu foto'} con fecha, ubicación y huella digital.</p>
    ${t('testigos','Testigos (opcional, solo si aceptaron)')}`)}
  ${sec(6,'A quién va dirigida',`${chips('destino',['smadsot','profepa']).replace('>smadsot<','>'+DESTINO.smadsot.corto+'<').replace('>profepa<','>'+DESTINO.profepa.corto+'<')}
    <label class="check"><input type="checkbox" data-q="reserva" ${d.reserva?'checked':''}><span><b>Pedir que se reserve mi identidad.</b> La autoridad conoce tu nombre, pero le solicitas guardar el secreto.</span></label>
    ${d.reserva?`<label class="campo">Motivo de seguridad o interés particular<textarea data-q="motivo" maxlength="400">${esc(d.motivo)}</textarea></label>`:''}`)}
  <div id="faltaDen">${faltaDenHtml(f)}</div>
  <button class="btn pri" data-go="#formato/${folio}">${ic('file')}Ver el formato lleno</button></div>`;
}
const faltaDenHtml=f=>f.length?`<div class="aviso a">${ic('alert')}<div><b>Te falta:</b><ul style="margin:4px 0 0 16px">${f.map(x=>`<li>${x}</li>`).join('')}</ul></div></div>`:`<div class="aviso r">${ic('check')}<span>Tienes todos los datos que pide la ley.</span></div>`;

function formato(folio){
  const x=den(folio);if(!x)return denuncias();const {r,d}=x,f=faltaDen(d),fs=fotosDe(r);
  const b=(v,l='________________________')=>String(v||'').trim()?esc(String(v).trim()):`<span style="color:var(--senal-osc)">${l}</span>`;
  const fl=t=>new Date(t).toLocaleDateString('es-MX',{day:'numeric',month:'long',year:'numeric'}),ho=t=>new Date(t).toLocaleTimeString('es-MX',{hour:'2-digit',minute:'2-digit',hour12:false});
  const pto=v=>String(v||'').trim().replace(/[.\s]+$/,'');
  const pue=d.destino==='smadsot',agua=['descarga','espuma'].includes(r.tipo),T=DESTINO[d.destino];
  const det=[agua&&d.sale&&['Origen visible',d.sale],...DETALLE[r.tipo].map(([k,l])=>d[k]&&[l,d[k]]),d.desde&&['Desde cuándo',d.desde],d.frec&&['Frecuencia',d.frec]].filter(Boolean);
  const pet=[pue?'Tener por presentada esta denuncia popular y asignarle número de expediente (artículo 201 de la Ley estatal).':'Tener por presentada esta denuncia popular, acusar recibo y asignarle número de expediente (artículo 191 de la LGEEPA).',
    pue?'Realizar la visita de inspección y las diligencias necesarias para comprobar los hechos (artículo 202 de la Ley estatal).':'Realizar las diligencias necesarias para comprobar los hechos (artículo 192 de la LGEEPA).',
    pue?'Si los hechos son del orden federal, remitirla de inmediato a la Procuraduría Federal de Protección al Ambiente (artículo 199 de la Ley estatal).':'Si los hechos son competencia de otra autoridad, turnarla y notificármelo (artículo 191 de la LGEEPA).',
    'Notificarme el trámite y la resolución en el domicilio o medio señalado.'];
  if(d.reserva)pet.push(`Guardar secreto respecto de mi identidad (${pue?'artículo 200 de la Ley estatal':'artículo 190 de la LGEEPA'}), por el siguiente motivo: ${b(pto(d.motivo))}.`);
  const h=t=>`<h2 style="font-weight:700;font-size:16px;text-align:center;margin-top:8px;break-after:avoid">${t}</h2>`;
  return `<div class="cu formato" style="background:#fff">
  <div class="noimp" style="display:flex;flex-direction:column;gap:12px">${cabeza('Formato de denuncia','#cuestionario/'+folio)}${f.length?faltaDenHtml(f):''}
   <button class="btn sec" data-go="#cuestionario/${folio}">Editar mis datos</button></div>
  <p class="peq" style="border:1.5px solid var(--senal);color:var(--senal-osc);border-radius:8px;padding:8px 12px;text-align:center"><b>EJEMPLO.</b> Formato pendiente de revisión legal.</p>
  <p style="text-align:right"><b>Asunto:</b> Denuncia popular en materia ambiental<br>${b(d.munHechos,'__________')}, ${esc(d.edoHechos)}, a ${fl(Date.now())}</p>
  <p><b>${T.n}</b>${T.dom?'<br>'+T.dom:''}<br><b>PRESENTE</b></p>
  <p>${b(d.nombre)}, ${String(d.rep||'').trim()?`en representación de ${esc(d.rep)}`:'por mi propio derecho'}, con domicilio para recibir notificaciones en ${b(d.domicilio)}, ${b(d.municipio,'__________')}${d.cp?', C.P. '+esc(d.cp):''}${d.tel?', teléfono '+esc(d.tel):''}${d.correo?', correo '+esc(d.correo):''}, con fundamento en ${pue?'los artículos 199 y 200 de la Ley para la Protección del Ambiente Natural y el Desarrollo Sustentable del Estado de Puebla, y 189 y 190 de la Ley General del Equilibrio Ecológico y la Protección al Ambiente (LGEEPA)':'los artículos 189 y 190 de la Ley General del Equilibrio Ecológico y la Protección al Ambiente (LGEEPA)'}, presento <b>denuncia popular</b> por los siguientes:</p>
  ${h('HECHOS')}
  <p><b>Primero.</b> El ${fl(r.ts)}, a las ${ho(r.ts)} horas, en el siguiente lugar: ${b(pto(d.lugar))}${d.localidad?', '+esc(d.localidad):''}, municipio de ${b(d.munHechos,'__________')}, ${esc(d.edoHechos)}, observé lo siguiente (${TIPOS[r.tipo].n.toLowerCase()}):</p>
  <p style="padding-left:16px;border-left:3px solid var(--linea);white-space:pre-wrap">${b(d.hechos)}</p>
  ${det.length?`<p><b>Segundo.</b> Características observadas:</p><ul style="margin-left:20px">${det.map(([k,v])=>`<li>${k}: ${esc(pto(v))}.</li>`).join('')}</ul>`:''}
  ${d.afecta.length?`<p><b>${det.length?'Tercero':'Segundo'}.</b> Daños o molestias observados: ${esc(d.afecta.join('; ').toLowerCase())}.</p>`:''}
  ${h('UBICACIÓN Y PRESUNTO RESPONSABLE')}
  <p>Coordenadas registradas por el teléfono: <b>${r.lat.toFixed(5)}, ${r.lng.toFixed(5)}</b>${r.ej?' (ubicación de ejemplo)':''}. Tramo del río: ${tramo(r.tramo).n}.</p>
  <p>${d.sabe==='Tengo algunos datos'&&d.fuente?`Para identificar al presunto responsable aporto estos datos, sin que ello prejuzgue sobre su responsabilidad: ${esc(pto(d.fuente))}.`:'Desconozco quién es el responsable. Proporciono la ubicación para localizar la fuente contaminante.'}</p>
  ${agua?`${h('DISPOSICIONES APLICABLES')}<p>Los hechos podrían contravenir ${pue?'el artículo 129 de la Ley estatal, que obliga a que las descargas a ríos y cauces cumplan los límites permisibles y reciban tratamiento previo, y ':''}el artículo 121 de la LGEEPA, que prohíbe descargar aguas residuales con contaminantes sin tratamiento previo y sin permiso, además de las que la autoridad determine.</p>`:''}
  ${h('PRUEBAS')}
  <ol style="margin-left:20px"><li>${fs.length} fotografía${fs.length>1?'s':''} anexa${fs.length>1?'s':''}, con fecha, ubicación y huella digital SHA-256. Folio de registro ciudadano: ${r.folio}${r.caso?', caso '+r.caso:''}.</li>${String(d.testigos||'').trim()?`<li>Testigos: ${esc(pto(d.testigos))}.</li>`:''}<li>La inspección que realice la autoridad en el lugar.</li></ol>
  ${h('PETICIONES')}
  <ol style="margin-left:20px;display:flex;flex-direction:column;gap:4px">${pet.map(p=>`<li>${p}</li>`).join('')}</ol>
  <p>Manifiesto que lo aquí narrado corresponde a lo que observé.</p>
  <div style="text-align:center;margin-top:48px;break-inside:avoid"><div style="border-top:1.5px solid var(--tinta);width:260px;max-width:100%;margin:0 auto;padding-top:8px">${b(d.nombre,'Nombre completo')}<br><span class="peq mut">Nombre y firma</span></div></div>
  <div style="break-before:page"></div>
  ${h('ANEXO · FOTOGRAFÍAS')}
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">${fs.map((p,i)=>`<figure style="break-inside:avoid"><img alt="Fotografía ${i+1}" src="${fsrc(p.src,r.tipo)}" style="width:100%;max-height:300px;object-fit:contain;background:var(--papel2);border-radius:8px;display:block"><figcaption class="peq"><b>Foto ${i+1}.</b> ${fl(p.ts)}, ${ho(p.ts)} horas. ${p.sitio?'Tomada en sitio con la app.':'De galería; la ubicación es la del teléfono al registrar.'}<br><span style="font-family:monospace;word-break:break-all;font-size:12px">SHA-256: ${p.huella||'sin huella'}</span></figcaption></figure>`).join('')}</div>
  <button class="btn rio noimp" data-act="imprimir">${ic('download')}Imprimir o guardar en PDF</button>
  <p class="peq mut noimp">La app no envía esta denuncia: la firmas y la entregas tú.</p>
  <div class="noimp">${comoPresentar()}</div></div>`;
}

/* ===== aviso de privacidad ===== */
const PD=t=>`<mark style="background:var(--ambar-claro);color:var(--ambar-osc);padding:0 4px;border-radius:4px">[${t}]</mark>`;
const AVISO_CORTO=`<p><b>Ciudadanos por el Río Atoyac</b>, con domicilio en ${PD('domicilio completo')}, usa tus datos para recibir y revisar tus registros, avisarte de su avance y, si tú lo decides, llenar una denuncia formal. En público solo aparece tu alias. Puedes limitar el uso de tus datos o borrarlos en Yo › Eliminar mi cuenta o escribiendo a ${PD('correo de privacidad')}.</p>`;
const AVISO=[
 ['Quién es responsable de tus datos',`<p>${PD('razón social completa de la asociación')}, conocida como Ciudadanos por el Río Atoyac, con domicilio en ${PD('calle, número, colonia, municipio, estado y C.P.')}. Encargado de datos personales: ${PD('nombre o área')}, correo ${PD('correo de privacidad')}, teléfono 222 484 0171.</p>`],
 ['Qué datos usamos',`<ul><li><b>Para registrar:</b> alias y, si quieres, brigada.</li><li><b>Si eliges dejar tus datos completos:</b> nombre, teléfono, correo, domicilio, municipio y código postal.</li><li><b>De cada registro:</b> hasta 4 fotos, fecha, hora, ubicación, descripción y huella digital de las fotos.</li><li><b>Si preparas una denuncia formal:</b> además, los datos del cuestionario y, en su caso, los de testigos que aceptaron ser mencionados.</li></ul><p>No pedimos datos personales sensibles, como salud, religión u opiniones políticas. Te pedimos no incluirlos en tus descripciones.</p>`],
 ['Para qué los usamos',`<p><b>Finalidades necesarias:</b></p><ul><li>Recibir, revisar y publicar tus registros con tu alias.</li><li>Avisarte del avance y pedirte información.</li><li>Integrar expedientes ciudadanos para las autoridades, sin tu nombre.</li><li>Llenar el formato de denuncia popular cuando tú lo pidas.</li></ul><p><b>Finalidades que requieren tu consentimiento y puedes rechazar:</b></p><ul><li>Invitarte a jornadas, talleres y eventos.</li><li>Elaborar estadísticas sobre participación ciudadana.</li></ul><p>Para rechazarlas, escribe a ${PD('correo de privacidad')}.</p>`],
 ['Qué se ve en público',`<p>Solo tu alias, las fotos revisadas, el tipo de problema, la fecha y la ubicación del caso. Nunca tu nombre, teléfono, correo o domicilio. Antes de publicar, el equipo tapa rostros y placas.</p>`],
 ['Con quién se comparten',`<p>No vendemos tus datos. Tu nombre y datos de contacto solo llegan a una autoridad si tú presentas la denuncia formal o autorizas que la asociación la entregue. Sin tu consentimiento solo se transfieren en los casos que marca el artículo 36 de la ley; por ejemplo, cuando sea legalmente exigido para procurar o administrar justicia.</p><p>Proveedores que guardan la información por cuenta de la asociación: ${PD('proveedor de nube y país donde se guardan los datos')}.</p><p>☐ Acepto &nbsp; ☐ No acepto que la asociación entregue mis datos de contacto a la autoridad ambiental cuando yo solicite apoyo para mi denuncia. ${PD('estas casillas se activarán en la versión final')}</p>`],
 ['Cómo limitar su uso o retirar tu consentimiento',`<p>Puedes usar solo un alias, quitar tus datos completos en Yo › Mis datos, o eliminar tu cuenta. También puedes escribir a ${PD('correo de privacidad')}. Retirar tu consentimiento no tiene efectos hacia atrás: los casos ya publicados se conservan sin tu alias.</p>`],
 ['Tus derechos ARCO',`<p>Puedes acceder a tus datos, rectificarlos, cancelarlos u oponerte a su uso. Envía tu solicitud a ${PD('correo de privacidad')} con:</p><ul><li>Tu nombre y domicilio u otro medio para responderte.</li><li>Un documento que acredite tu identidad o la de tu representante.</li><li>La descripción clara de los datos y del derecho que quieres ejercer.</li><li>Cualquier dato que ayude a localizarlos, como tu alias o folio.</li></ul><p>Te responderemos en un máximo de 20 días hábiles y, si procede, se hará efectivo dentro de los 15 días hábiles siguientes. Es gratuito, salvo costos de copias o envío.</p><p>Si no estás conforme, puedes acudir a la Secretaría Anticorrupción y Buen Gobierno dentro de los 15 días hábiles siguientes a la respuesta.</p>`],
 ['Cuánto tiempo los guardamos y cómo los protegemos',`<p>Conservamos tus datos mientras tengas cuenta y hasta ${PD('plazo')} después de cerrar tus casos. Se aplican medidas administrativas, técnicas y físicas de seguridad: ${PD('describir las medidas de la versión final')}. Si una vulneración afecta de forma significativa tus derechos, te avisaremos de inmediato.</p>`],
 ['Personas menores de edad',`<p>${PD('definir edad mínima y cómo se obtiene la autorización de madre, padre o tutor')}</p>`],
 ['Tecnologías que usa la app',`<p>La app guarda información en la memoria de tu teléfono para funcionar. Para mostrar el mapa y las letras se conecta a servicios externos (OpenStreetMap, Google Maps, Google Fonts y unpkg), que pueden recibir datos técnicos como tu dirección IP. Usa la cámara y la ubicación solo cuando registras y con tu permiso.</p>`],
 ['Cambios a este aviso',`<p>Los cambios se publicarán en esta pantalla y en www.ciudadanosporelatoyac.org. Si cambia para qué usamos tus datos, te pediremos de nuevo tu consentimiento.</p>`]];
const avisoHtml=()=>AVISO.map(([t,c],i)=>`<section style="display:flex;flex-direction:column;gap:8px"><h2 class="h2">${i+1}. ${t}</h2>${c}</section>`).join('');
function privacidad(){return `<div class="cu aviso-int">${cabeza('Aviso de privacidad','#yo')}
  <div class="aviso a">${ic('alert')}<span><b>Borrador para revisión del área legal.</b> Lo marcado en amarillo falta por definir. Versión del 22 de diciembre de 2026.</span></div>
  <div class="aviso r">${ic('shield')}<span>En esta versión de prueba tus datos y fotos se guardan solo en tu teléfono. No se envían a la asociación.</span></div>
  ${avisoHtml()}
  <p class="peq mut">Fundamento: Ley Federal de Protección de Datos Personales en Posesión de los Particulares, artículos 15 y 16.</p></div>`}

/* ===== acciones ===== */
const ACC_DEN={
  qUno(v){const [f,k,o]=v.split('|'),d=S.denuncias[f];d[k]=d[k]===o&&!['destino','edoHechos'].includes(k)?'':o;if(k==='edoHechos')d.destino=o==='Tlaxcala'?'profepa':'smadsot';guarda();render()},
  qVarios(v){const [f,k,o]=v.split('|'),d=S.denuncias[f],no='No he visto daños';d[k]=d[k].includes(o)?d[k].filter(x=>x!==o):o===no?[no]:d[k].filter(x=>x!==no).concat(o);guarda();render()}
};
document.addEventListener('input',e=>{const k=e.target.dataset&&e.target.dataset.q;if(!k)return;
  const c=e.target.closest('[data-den]');if(!c)return;const d=S.denuncias[c.dataset.den];
  if(e.target.type==='checkbox'){d[k]=e.target.checked;guarda();render();return}
  d[k]=e.target.value;guarda();document.getElementById('faltaDen').innerHTML=faltaDenHtml(faltaDen(d))});
