/* ===== EN VIVO: pieza independiente para tiendas que venden por live =====
   Se descarga solo cuando la hoja dice en_vivo = si. No depende de la página: la tienda le pasa sus funciones.
   EnVivo.montar({
     datos:   enlace CSV de la pestaña "en_vivo" (columnas clave,valor),
     texto:   ese CSV si ya se leyó (opcional),
     despues: elemento detrás del cual aparece la sección,
     menus:   [menús donde se agrega el enlace],  insignia: caja del encabezado (opcional),
     prenda:  function(codigo) -> {n, precio, foto, grande, recorte, tallas:[{t,hay}], ref} o null,
     agregar: function(prenda, talla, letra),  ver: function() abre la bolsa
   })
   Colores: usa las variables de la página --tinta, --pared, --sard y --tit. */
(function(){
var C,el,links=[],est={},ult='',sel=null,cada=20000,VIEJO='envivo-ultimo';
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return '&#'+c.charCodeAt(0)+';'})}
function sinT(s){return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()}
function lee(t){var o={};String(t).split(/\r?\n/).forEach(function(l){var c=l.match(/"(?:[^"]|"")*"|[^,;]+/g);if(!c)return;c=c.map(function(v){return v.replace(/^"|"$/g,'').replace(/""/g,'"').trim()});o[sinT(c[0]).replace(/\s+/g,'_')]=(c[1]||'').slice(0,300)});return o}
/* "hasta" (opcional): fecha y hora del Perú, 2027-01-15 22:30 o 15/01/2027 22:30. Al pasar, se apaga solo. */
function vencio(h){if(!h)return false;var a=h.match(/^(\d{4})-(\d\d?)-(\d\d?)[ T](\d\d?):(\d\d)/),b=h.match(/^(\d\d?)\/(\d\d?)\/(\d{4})[ ,]+(\d\d?):(\d\d)/);if(b)a=[0,b[3],b[2],b[1],b[4],b[5]];return a?Date.now()>Date.UTC(+a[1],a[2]-1,+a[3],+a[4]+5,+a[5]):false}
function vivo(o){return /^(si|x|1|true|verdadero)$/.test(sinT(o.en_vivo))&&!vencio(o.hasta)}
function enlace(u){try{var x=new URL(u);return x.protocol==='https:'&&/(^|\.)(tiktok|facebook|instagram)\.com$|^fb\.watch$/.test(x.hostname)?x.href:''}catch(e){return ''}}
function letras(o){return Object.keys(o).filter(function(k){return /^[a-z]$/.test(k)&&o[k]}).sort().map(function(k){var p=C.prenda(o[k]);return p?{l:k.toUpperCase(),p:p}:null}).filter(Boolean)}
function talla(p,t){t=String(t).toUpperCase();return p.tallas.find(function(x){return String(x.t).toUpperCase()===t})}
/* entiende "C talla M", "c m", "la C en talla m", "M de la C" */
function entiende(txt){var ls=letras(est),w=sinT(txt).toUpperCase().replace(/[^A-Z0-9]+/g,' ').trim().split(' ').filter(function(x){return x&&!/^(TALLA|LA|LETRA|EN|DE|QUIERO|LA|EL|POR|FAVOR|PRENDA|Y|UNA|UN)$/.test(x)}),r={};
if(!w.length)return r;
var c=w.filter(function(x){return ls.some(function(y){return y.l===x})});
c.some(function(l){var y=ls.find(function(q){return q.l===l}),i=w.indexOf(l),resto=w.filter(function(_,k){return k!==i}),t=resto.map(function(z){return talla(y.p,z)}).filter(Boolean)[0];if(!r.y||t){r={y:y,t:t}}return !!t});
if(!r.y)r.mal=1;return r}
function di(t,mal){var m=el.querySelector('.ev-m');m.textContent=t;m.classList.toggle('mal',!!mal)}
function pide(y,t){if(!y){di('No encuentro esa letra. Escribe la letra y tu talla, por ejemplo: '+ej()+'.',1);return}
marca(y.l);if(!t){di('Letra '+y.l+': '+y.p.n+'. Falta tu talla: '+y.p.tallas.filter(function(x){return x.hay}).map(function(x){return x.t}).join(', ')+'.',1);return}
if(!t.hay){di('La letra '+y.l+' en talla '+t.t+' está agotada.',1);return}
C.agregar(y.p,t.t,y.l);di('Letra '+y.l+', talla '+t.t+': '+y.p.n+'. Está en tu bolsa.');el.querySelector('input').value='';el.querySelector('.ev-b').hidden=false}
function ej(){var y=letras(est)[0];if(!y)return 'C talla M';var t=y.p.tallas.find(function(x){return x.hay})||y.p.tallas[0];return y.l+' talla '+t.t}
function marca(l){sel=l;pinta()}
function pinta(){var ls=letras(est),act=sinT(est.prenda_actual).toUpperCase(),y=ls.find(function(x){return x.l===sel})||ls.find(function(x){return x.l===act})||ls[0],u=enlace(est.enlace||'');
el.querySelector('.ev-l').innerHTML=ls.map(function(x){var a=x.l===act;return '<li><button type="button" data-l="'+x.l+'" aria-pressed="'+(x===y)+'"'+(a?' class="ya"':'')+' aria-label="Letra '+x.l+': '+esc(x.p.n)+(a?', la están mostrando ahora':'')+'"><b>'+x.l+'</b><img src="'+esc(x.p.foto)+'" alt="" loading="lazy" class="'+(x.p.recorte?'rec':'')+'"></button></li>'}).join('');
var f=el.querySelector('.ev-f');if(!y){f.innerHTML='<p class="ev-v">Todavía no hay letras cargadas. Mira el catálogo mientras tanto.</p>';return}
f.innerHTML='<img src="'+esc(y.p.grande)+'" alt="'+esc(y.p.n)+'" class="'+(y.p.recorte?'rec':'')+'"><div><p class="ev-a">'+(y.l===act?'La están mostrando ahora':'Letra '+y.l+' del live')+'</p><h3><span>'+y.l+'</span>'+esc(y.p.n)+'</h3><p class="ev-p">'+esc(y.p.precio)+'</p><div class="sizes" role="group" aria-label="Agregar talla">'+y.p.tallas.map(function(t){return '<button type="button" data-t="'+esc(t.t)+'"'+(t.hay?'':' disabled')+' aria-label="Agregar letra '+y.l+' talla '+esc(t.t)+(t.hay?'':', agotada')+'">'+esc(t.t)+'</button>'}).join('')+'</div></div>';
var a=el.querySelector('.ev-u');a.hidden=!u;if(u)a.href=u;el.querySelector('input').placeholder=ej()}
function enc(){if(el)return;var c=document.createElement('link');c.rel='stylesheet';c.href='/envivo/envivo.css';
el=document.createElement('section');el.id='en-vivo';el.className='ev';el.setAttribute('aria-labelledby','evT');
el.innerHTML='<div class="ev-w"><div class="ev-c"><h2 id="evT">En vivo ahora</h2><a class="ev-u" target="_blank" rel="noopener" hidden>Ver el live</a></div><div class="ev-f"></div><ol class="ev-l" aria-label="Letras del live"></ol><form class="ev-o" novalidate><label for="evI">Pide por letra y talla</label><div><input id="evI" maxlength="60" autocomplete="off" autocapitalize="characters"><button class="btn">Agregar</button></div><p class="ev-m" role="status">Escribe la letra que viste en el live y tu talla.</p><button type="button" class="ev-b" hidden>Ver mi bolsa y pedir</button></form></div>';
el.addEventListener('click',function(e){var l=e.target.closest('[data-l]'),t=e.target.closest('[data-t]');if(l){marca(l.dataset.l);var n=el.querySelector('[data-l="'+l.dataset.l+'"]');if(n)n.focus({preventScroll:true})}
else if(t&&!t.disabled){var k=el.querySelector('[data-l][aria-pressed=true]').dataset.l,y=letras(est).find(function(x){return x.l===k});pide(y,talla(y.p,t.dataset.t))}
else if(e.target.closest('.ev-b'))C.ver()});
el.querySelector('form').addEventListener('submit',function(e){e.preventDefault();var v=el.querySelector('input').value;if(!v.trim()){di('Escribe la letra y tu talla, por ejemplo: '+ej()+'.',1);return}var r=entiende(v);pide(r.y,r.t)});
/* entra cuando sus estilos ya cargaron, y sin mover lo que el visitante está leyendo */
c.onload=c.onerror=function(){if(!el||!vivo(est))return;pinta();var y0=C.despues.getBoundingClientRect().bottom,arriba=y0<0;C.despues.after(el);if(arriba){var h=el.offsetHeight;if(!CSS.supports('overflow-anchor','auto'))scrollBy({top:h,behavior:'instant'})}};
document.head.appendChild(c);
C.menus.forEach(function(m){var a=document.createElement('a');a.href='#en-vivo';a.textContent='En vivo';m.prepend(a);links.push(a)});
if(C.insignia){var b=document.createElement('a');b.href='#en-vivo';b.className='ev-i';b.textContent='En vivo';C.insignia.prepend(b);links.push(b)}}
function apaga(){if(!el)return;el.remove();el=null;sel=null;links.forEach(function(a){a.remove()});links=[]}
function aplica(t){var o=lee(t);if(!('en_vivo' in o))throw Error('la pestaña no tiene en_vivo');if(o.prenda_actual!==est.prenda_actual)sel=null;est=o;if(t===ult&&el)return;ult=t;if(!vivo(o)){apaga();return}try{localStorage.setItem(VIEJO,t)}catch(e){}
if(!el)enc();else if(el.isConnected)pinta()}
function pide1(){if(document.visibilityState!=='visible')return;fetch(C.datos,{cache:'no-store'}).then(function(r){if(!r.ok)throw Error(r.status);return r.text()}).then(aplica).catch(function(e){console.warn('En vivo: sigo con lo último que se leyó ('+e.message+').');if(el&&vencio(est.hasta))apaga()})}
window.EnVivo={montar:function(c){C=c;if(c.texto)try{aplica(c.texto)}catch(e){}else pide1();setInterval(pide1,cada);document.addEventListener('visibilitychange',pide1)},entiende:entiende,refrescar:function(){if(el&&el.isConnected)pinta()}};
})();
