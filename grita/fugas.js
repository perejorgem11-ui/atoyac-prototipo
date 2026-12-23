// ================= Fugas de agua =================
// Organismos de agua con teléfono. of:1 = visto en su página oficial (23 dic 2026); of:0 = solo en el directorio nacional 2024
const ORG={
 pue:{org:'Agua de Puebla',tel:'2222117070',nota:'Las 24 horas, todos los días.',of:1},
 spc:{org:'SOSAPACH',tel:'2222470115',nota:'Atiende las fugas de sus usuarios.',of:1},
 sac:{org:'Ayuntamiento de San Andrés Cholula',tel:'2224037000',nota:'Conmutador: pide el área de agua potable.',of:1},
 cua:{org:'SOSAPAC',tel:'2222269761',nota:'Pide tu número de folio.',of:1},
 '015':{org:'Ayuntamiento de Amozoc',tel:'2229850910',nota:'Conmutador: pide el área de agua potable.',of:1},
 '156':{org:'OOSAPAT',tel:'2383825000',nota:'Gerencia Operativa: extensiones 123 a 127.',of:1},
 '019':{org:'SOAPAMA',tel:'2444456620',nota:'Pide tu número de folio.',of:1},
 '132':{org:'SOSAPATEX',tel:'2484848014',nota:'Pide tu número de folio.',of:1},
 '208':{org:'SOSAPAZ',tel:'7979755907',nota:'Pide tu número de folio.',of:1},
 '071':{org:'ESAPAH',tel:'7767621222',nota:'Pide tu número de folio.',of:1},
 '074':{org:'SOSAPAHUE',tel:'2272763711',of:0},
 '085':{org:'SOSAPAMIM',tel:'2434360539',of:0},
 '154':{org:'SOAPATEC',tel:'2494220132',of:0},
 '004':{org:'SOAPAA',tel:'2494240426',of:0},
 '003':{org:'SOSAPAMA',tel:'9535342607',of:0},
 '053':{org:'Sistema operador de agua de Chignahuapan',tel:'7979712995',of:0},
 '197':{org:'SOAPAX',tel:'7647640400',of:0},
 '207':{org:'Sistema operador de agua de Zacapoaxtla',tel:'2333143148',of:0},
 '186':{org:'SOSAPATLAT',tel:'2333180604',of:0}};
const MUNIS=MUN_NOM.map(([id,n])=>({id,n,...(ORG[id]||{})}));
const MUN_CAJA={};MUNIS.forEach(m=>{let a=90,b=-90,c=180,d=-180;MUN_LIM[m.id].forEach(P=>P.forEach(([la,lo])=>{a=Math.min(a,la);b=Math.max(b,la);c=Math.min(c,lo);d=Math.max(d,lo)}));MUN_CAJA[m.id]=[[a,c],[b,d]]});
const GRADOS={goteo:'Goteo',chorro:'Chorro continuo',brota:'Brota de la calle'};
const muni=id=>MUNIS.find(m=>m.id===id);
const telVer=t=>t.replace(/(\d{3})(\d{3})(\d{4})/,'$1 $2 $3');
function muniDe(la,lo){for(const m of MUNIS){const [[a0,c0],[b0,d0]]=MUN_CAJA[m.id];if(la<a0||la>b0||lo<c0||lo>d0)continue;
  for(const P of MUN_LIM[m.id]){let d=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const [a,b]=P[i],[c,e]=P[j];if((b>lo)!==(e>lo)&&la<(c-a)*(lo-b)/(e-b)+a)d=!d}
  if(d)return m.id}}return null}
const gmaps=(la,lo)=>`https://www.google.com/maps/search/?api=1&query=${(+la).toFixed(6)}%2C${(+lo).toFixed(6)}`;
const esFuga=x=>x&&x.tipo==='fuga';
// Nombre del lugar: municipio para las fugas, tramo para el río
const lugarDe=x=>esFuga(x)?(muni(x.mun)?.n||'Otro municipio'):tramo(x.tramo).n;
const fugas=()=>S.casos.filter(c=>esFuga(c)&&c.estado!=='revision'&&c.estado!=='rechazado'&&!S.bloqueados.includes(c.autor));
let munSel='';

const EJ_CENTRO={pue:[19.0414,-98.2063],spc:[19.0633,-98.3064],sac:[19.0510,-98.2960],cua:[19.0900,-98.2730],sic:[18.9990,-98.3780],'156':[18.4617,-97.3928],'019':[18.9087,-98.4372],'132':[19.2822,-98.4389],'174':[19.8174,-97.3594],'071':[20.1753,-98.0528],'085':[18.6026,-98.4650]};
function fugasEjemplo(){const v0=S.fugasEj||0;
  if(v0<1)ponEjemplo({pue:5,spc:3,sac:3,cua:3,sic:1},77,100);
  if(v0<2)ponEjemplo({'156':3,'019':2,'132':2,'174':2,'071':1,'085':1},91,130);
  S.fugasEj=2}
function ponEjemplo(cuantas,sem,n){const r=rnd(sem),hoy=Date.now();
  Object.entries(cuantas).forEach(([k,t])=>{const c0=EJ_CENTRO[k];for(let i=0;i<t;i++){
    let la,lo,v=0;do{la=c0[0]+(r()-.5)*.045;lo=c0[1]+(r()-.5)*.045}while(muniDe(la,lo)!==k&&++v<60);
    if(muniDe(la,lo)!==k)continue;
    const g=Object.keys(GRADOS)[Math.floor(r()*3)],dias=1+Math.floor(r()*30),creado=hoy-dias*DIA,ok=r()>.72;
    S.casos.push({id:'FGA-0'+(++n),ej:true,tipo:'fuga',mun:k,grado:g,dir:'Dirección de ejemplo',tramo:null,titulo:'Fuga de agua · '+GRADOS[g].toLowerCase(),lat:la,lng:lo,testigos:1+Math.floor(r()*8),fotos:[{src:'ej:'+(n*3),sitio:true,ts:creado}],creado,estado:ok?'reparada':'publicado',autor:ALIAS[Math.floor(r()*4)],
      hist:[{ts:creado,txt:'Primer registro',k:'ok'},{ts:creado+DIA*.4,txt:'Publicado tras revisión',k:'ok'},...(ok?[{ts:creado+DIA*.9,txt:'Reparada, según confirmó el equipo',k:'ok'}]:[])]})}})}

function vFugas(){
  const fs=fugas(),sel=munSel?fs.filter(c=>c.mun===munSel):fs,ab=sel.filter(c=>c.estado!=='reparada'),m=muni(munSel);
  const con=MUNIS.map(x=>{const q=fs.filter(c=>c.mun===x.id),a=q.filter(c=>c.estado!=='reparada').length;return {x,q:q.length,a}}).filter(o=>o.q).sort((p,q)=>q.a-p.a||q.q-p.q);
  return `<button class="btn pri" data-act="reportarFuga">${ic('camera')}Reportar una fuga</button>
  <div style="display:flex;gap:8px;align-items:flex-end"><label class="campo" style="flex:1;min-width:0">Municipio<select id="munFiltro" data-act="munFiltro"><option value="">Todo el estado</option>${MUNIS.map(x=>`<option value="${x.id}" ${munSel===x.id?'selected':''}>${x.n}</option>`).join('')}</select></label>
  <button class="btn sec mini" style="flex:none;width:auto;min-height:48px" data-act="munAqui">${ic('pin')}Mi ubicación</button></div>
  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">
   <div class="box" style="padding:12px"><div class="tt" style="font-size:28px;color:var(--senal)">${ab.length}</div><div class="peq mut">fugas abiertas</div></div>
   <div class="box" style="padding:12px"><div class="tt" style="font-size:28px">${ab.length?Math.max(...ab.map(c=>Math.round((Date.now()-c.creado)/DIA))):0} d</div><div class="peq mut">la más antigua</div></div>
   <div class="box" style="padding:12px"><div class="tt" style="font-size:28px;color:var(--ok)">${sel.length-ab.length}</div><div class="peq mut">reparadas</div></div></div>
  <div id="mapaFugas" role="region" aria-label="Mapa de fugas por municipio" style="height:320px;border-radius:14px;overflow:hidden;border:1px solid var(--linea);position:relative;z-index:0"></div>
  <div class="peq" style="display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;margin-top:-4px"><span style="display:flex;gap:4px;align-items:center"><i style="width:12px;height:12px;border-radius:50%;background:#C2410C"></i>Abierta</span><span style="display:flex;gap:4px;align-items:center"><i style="width:12px;height:12px;border-radius:50%;background:#2E7D4F"></i>Reparada</span><span class="mut">Más oscuro: más fugas abiertas</span></div>
  ${m?tarjetaOrg(m):''}
  <h2 class="h2">${m?'Fugas en '+m.n:'Fugas por municipio'}</h2>
  ${m?(sel.length?`<div class="box lista" style="padding:0 16px">${sel.slice().sort((a,b)=>b.creado-a.creado).map(tarjetaCaso).join('')}</div>`:`<div class="vacio"><span class="circ">${ic('check','g')}</span><b>Sin fugas registradas aquí</b><span class="peq mut">Si ves una, repórtala con foto.</span></div>`)
   :`<div class="box lista" style="padding:0 16px">${con.map(({x,q,a})=>`<button class="fila" data-act="munFuga" data-v="${x.id}"><span style="flex:1"><b>${x.n}</b><br><span class="peq mut">${a} abierta${a===1?'':'s'} · ${q-a} reparada${q-a===1?'':'s'}</span></span>${ic('chev','mut')}</button>`).join('')}</div><p class="peq mut">Solo aparecen los municipios con fugas registradas. Para ver otro, elígelo arriba.</p>`}
  <div class="box"><b>¿Por qué importan las fugas?</b><p style="margin-top:8px">Entre 40 y 50 % del agua disponible en los municipios de Puebla se pierde por fugas, según dijo el gobernador el 22 de diciembre de 2026.</p><a class="btn sec mini" style="margin-top:12px" href="https://diariopuntual.com/ciudad/2026/12/22/14584/puebla-perdida-agua-fugas-sistemas-operadores-2027" target="_blank" rel="noopener">${ic('link')}Leer la nota (Puntual)</a></div>
  <button class="btn sec" data-act="kmlFugas">${ic('download')}Descargar para Google Maps (KML)</button>
  <p class="peq mut">Las fugas que ves son de ejemplo. Límites municipales de INEGI, simplificados.</p>`;
}
function tarjetaOrg(m){const caja=x=>`<div class="box" style="background:var(--rio-claro);border-color:#B9D3E6"><div class="peq" style="color:var(--rio-osc)">Quién repara en ${m.n}</div>${x}</div>`;
  if(!m.tel)return caja(`<b>Organismo de agua por confirmar</b><p class="peq" style="margin-top:4px">Todavía no tenemos el teléfono de este municipio. Pregunta en tu ayuntamiento o revisa tu recibo de agua.</p><a class="btn sec mini" style="margin-top:12px" href="https://www.google.com/search?q=${encodeURIComponent('teléfono agua potable ayuntamiento '+m.n+' Puebla')}" target="_blank" rel="noopener">${ic('link')}Buscar el teléfono en Google</a>`);
  return caja(`<b>${m.org}</b><p class="peq" style="margin-top:4px">${m.of?m.nota:'Número del directorio nacional de 2024; puede haber cambiado.'} Si tu recibo de agua es de otro organismo, llama a ese.</p><a class="btn rio" style="margin-top:12px" href="tel:+52${m.tel}">${ic('phone')}Llamar al ${telVer(m.tel)}</a>`)}
function iniciaMapaFugas(){
  const el=document.getElementById('mapaFugas');if(!el)return;
  if(typeof L==='undefined'){el.innerHTML=`<div class="vacio" style="height:100%;justify-content:center"><span class="circ">${ic('wifioff','g')}</span><b>El mapa necesita internet</b><span class="peq mut">Abajo está la lista por municipio.</span></div>`;return}
  mapaObj=L.map(el,{zoomControl:true,scrollWheelZoom:false,preferCanvas:true});
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© OpenStreetMap · INEGI',maxZoom:18,className:'teselas'}).addTo(mapaObj);
  const fs=fugas(),cu={};fs.forEach(c=>{if(c.estado!=='reparada')cu[c.mun]=(cu[c.mun]||0)+1});const mx=Math.max(1,...Object.values(cu));
  MUNIS.forEach(m=>{const n=cu[m.id]||0,on=munSel===m.id;
    L.polygon(MUN_LIM[m.id].map(P=>[P]),{color:'#1F5F8B',weight:on?4:1,opacity:on?1:.6,fillColor:'#1F5F8B',fillOpacity:n?.12+.3*n/mx:.02}).addTo(mapaObj).on('click',()=>{if(munSel!==m.id)ACC.munFuga(m.id)})});
  const vis=munSel?fs.filter(c=>c.mun===munSel):fs,caja=munSel?(vis.length?L.latLngBounds(vis.map(c=>[c.lat,c.lng])).pad(.4):L.latLngBounds(MUN_CAJA[munSel])):L.latLngBounds(Object.values(MUN_CAJA).flat());
  mapaObj.fitBounds(caja,{padding:[4,4],maxZoom:15});
  vis.forEach(c=>L.circleMarker([c.lat,c.lng],{radius:munSel?9:6,color:'#fff',weight:2,fillColor:c.estado==='reparada'?'#2E7D4F':'#C2410C',fillOpacity:.95}).bindPopup(`<b>${esc(c.titulo)}</b><br>${esc(c.dir)}, ${lugarDe(c)}<br>${hace(c.creado)}<br><a href="#caso/${c.id}">Ver el caso</a> · <a href="${gmaps(c.lat,c.lng)}" target="_blank" rel="noopener">Google Maps</a>`).addTo(mapaObj));
}
// Datos extra del registro cuando es una fuga
function camposFuga(){return `<div class="box" style="display:flex;flex-direction:column;gap:16px">
  <div><b style="font-size:14px">¿Qué tan fuerte es?</b><div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px">${Object.entries(GRADOS).map(([k,n])=>`<button class="chip ${REG.grado===k?'r':'g'}" style="min-height:44px;padding:0 16px" data-act="gradoFuga" data-v="${k}" aria-pressed="${REG.grado===k}">${n}</button>`).join('')}</div></div>
  <label class="campo">Municipio<select id="munReg" data-act="munReg"><option value="">Elige el municipio</option>${MUNIS.map(m=>`<option value="${m.id}" ${REG.mun===m.id?'selected':''}>${m.n}</option>`).join('')}</select></label>
  <label class="campo">Calle, número y colonia<input type="text" id="dirReg" maxlength="140" value="${esc(REG.dir)}" placeholder="Ej.: frente al número 12, entre qué calles"></label></div>`}
const faltaFuga=()=>!REG.grado?'Dinos qué tan fuerte es la fuga.':!REG.mun?'Elige el municipio.':(REG.dir||'').trim().length<8?'Escribe la calle, el número y la colonia.':'';
// Aviso para llamar al organismo que repara
function avisaFuga(r){const m=muni(r.mun),t=`Reporto una fuga de agua (${GRADOS[r.grado].toLowerCase()}) en ${r.dir}, ${m.n}.${r.ej?'':' Ubicación: '+gmaps(r.lat,r.lng)}`;
  return `<div style="text-align:left">${tarjetaOrg(m)}</div><p class="peq mut" style="text-align:left">Esta versión de prueba no avisa al organismo. Para que la reparen, llama tú y pide un número de folio.</p>
  ${r.ej?`<div class="aviso a">${ic('alert')}<span>No se leyó tu ubicación. Da bien la dirección cuando llames.</span></div>`:`<a class="btn sec" href="${gmaps(r.lat,r.lng)}" target="_blank" rel="noopener">${ic('map')}Ver el punto en Google Maps</a>`}
  <a class="btn sec" href="https://wa.me/?text=${encodeURIComponent(t)}" target="_blank" rel="noopener">${ic('share')}Compartir por WhatsApp</a>`}
function accionesFuga(c){const m=muni(c.mun);return `${m?tarjetaOrg(m):''}<a class="btn sec" href="${gmaps(c.lat,c.lng)}" target="_blank" rel="noopener">${ic('map')}Abrir en Google Maps</a>
  ${c.estado==='reparada'?'':S.rol==='equipo'?`<button class="btn sec" data-act="fugaLista" data-v="${c.id}">${ic('check')}Confirmar que ya está reparada</button>`:c.avisoRep?`<div class="aviso a">${ic('clock')}<span>Alguien avisó que ya quedó. Falta que el equipo lo confirme.</span></div>`:`<button class="btn sec" data-act="fugaAviso" data-v="${c.id}">${ic('check')}Avisar que ya la repararon</button>`}`}
const ACC_FUGA={
  verFugas(){S.bienvenida=true;guarda();munSel='';ir('#rio/fugas')},
  reportarFuga(){nuevoReg();REG.tipo='fuga';ir('#camara')},
  munFuga(v){munSel=v;render()},
  munFiltro(v,el){munSel=el.value;render()},
  munAqui(){if(!navigator.geolocation)return toast('Este teléfono no da la ubicación. Elige el municipio en la lista.');toast('Buscando tu municipio…');
    navigator.geolocation.getCurrentPosition(p=>{const k=muniDe(p.coords.latitude,p.coords.longitude);if(!k)return toast('Estás fuera del estado de Puebla. Elige el municipio en la lista.');if(location.hash!=='#rio/fugas')return;munSel=k;render();toast('Estás en '+muni(k).n+'.')},()=>toast('No se pudo leer tu ubicación. Elige el municipio en la lista.'),{timeout:10000,maximumAge:60000})},
  gradoFuga(v){REG.grado=v;render()},
  munReg(v,el){REG.mun=el.value;render()},
  fugaAviso(id){const c=caso(id);c.avisoRep=1;c.hist.push({ts:Date.now(),txt:'Avisan que ya la repararon',k:'ya'});guarda();toast('Gracias. El equipo lo va a confirmar.');render()},
  fugaLista(id){const c=caso(id);c.estado='reparada';c.hist.push({ts:Date.now(),txt:'Reparada, según confirmó el equipo',k:'ok'});guarda();toast('La fuga quedó como reparada.');render()},
  kmlFugas(){const x=s=>esc(s).replace(/&#39;/g,'&apos;'),ej=c=>c.ej?'Dato de ejemplo. ':'';
    const k=`<?xml version="1.0" encoding="UTF-8"?>\n<kml xmlns="http://www.opengis.net/kml/2.2"><Document><name>Fugas de agua · Grita por el Atoyac</name><Style id="a"><IconStyle><color>ff0c41c2</color></IconStyle></Style><Style id="r"><IconStyle><color>ff4f7d2e</color></IconStyle></Style><Style id="m"><LineStyle><color>ff8b5f1f</color><width>2</width></LineStyle><PolyStyle><color>228b5f1f</color></PolyStyle></Style>`+
     MUNIS.filter(m=>fugas().some(c=>c.mun===m.id)).map(m=>`<Folder><name>${x(m.n)}</name><Placemark><name>Límite de ${x(m.n)}</name><styleUrl>#m</styleUrl><MultiGeometry>${MUN_LIM[m.id].map(P=>`<Polygon><outerBoundaryIs><LinearRing><coordinates>${P.concat([P[0]]).map(p=>p[1]+','+p[0]).join(' ')}</coordinates></LinearRing></outerBoundaryIs></Polygon>`).join('')}</MultiGeometry></Placemark>`+
      fugas().filter(c=>c.mun===m.id).map(c=>`<Placemark><name>${x(c.id+' · '+(GRADOS[c.grado]||'Fuga'))}</name><description>${x(ej(c)+c.dir+'. '+(c.estado==='reparada'?'Reparada':'Abierta')+'. Registrada el '+new Date(c.creado).toLocaleDateString('es-MX')+'. Testigos: '+c.testigos)}</description><styleUrl>#${c.estado==='reparada'?'r':'a'}</styleUrl><Point><coordinates>${c.lng.toFixed(6)},${c.lat.toFixed(6)}</coordinates></Point></Placemark>`).join('')+'</Folder>').join('')+'</Document></kml>';
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([k],{type:'application/vnd.google-earth.kml+xml'}));a.download='fugas-por-municipio.kml';a.click();toast('Ábrelo en Google Earth o impórtalo en Google My Maps.');return k}
};
document.addEventListener('input',e=>{if(e.target.id==='dirReg'&&REG){REG.dir=e.target.value;const q=faltaReg();document.getElementById('bEnviar').disabled=!!q;document.getElementById('faltaReg').textContent=q}});
