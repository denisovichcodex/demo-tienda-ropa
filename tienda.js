"use strict";
/* =====================================================================
   LISTA DE PRENDAS: todos los datos de cada prenda están aquí.
   Para un cliente real basta con editar esta lista.
   - cod: código de la prenda.  p: precio.  o: precio anterior (si tiene descuento).
   - c: categoría del filtro (mujer, hombre, basicos, oferta).
   - colores: solo los que se ven en una foto: [nombre, color en hexadecimal].
   - fotos: archivo de esta página (looks/...) o una dirección completa (https://...).
     v = qué muestra la foto. Cada foto de looks/ tiene su copia chica, terminada en -s.
   - tipo: 'sup' (polos, blusas, casacas, chompas: pecho, largo, manga)
           'pant' (pantalones: cintura, cadera, largo).
   - medidas: centímetros por talla. sup: contorno de pecho, largo y manga. pant: contorno de cintura, contorno de cadera y largo.
   - stock: unidades por talla (0 = agotada).
   - look: ids de 2 prendas que combinan.
   OJO: nombre, precio, precio anterior, categoría, tallas, tallas agotadas, foto principal,
   disponible, etiqueta y orden los manda la hoja de Google Sheets (ver "CATÁLOGO DESDE GOOGLE SHEETS").
   Lo de aquí se usa solo si la hoja no carga y nunca cargó en ese navegador.
   ===================================================================== */
var P=[
{id:1,cod:'NAT-001',n:'Polera verde neón',c:'hombre',p:95,tag:'Nuevo',
 colores:[['Verde neón','#6CD94E']],
 fotos:[{id:'looks/nat-001-modelo.webp',v:'Puesta'},{id:'looks/nat-001-detalle.webp',v:'Detalle'}],
 tipo:'sup',tallas:['S','M','L','XL'],medidas:{S:[108,64,56],M:[114,66,57],L:[120,68,58],XL:[126,70,59]},stock:{S:3,M:2,L:5,XL:0},
 modelo:'El modelo mide 1.75 m y usa talla M',
 desc:'Polera de frisa gruesa con capucha, bolsillo canguro y puños elásticos. Abriga en las mañanas frías sin pesar.',
 material:'80 % algodón, 20 % poliéster (frisa)',calce:'Oversize',cuidado:'Lavar al revés en agua fría. No usar secadora.',
 look:[12,3]},
{id:2,cod:'NAT-002',n:'Casaca negra urbana',c:'hombre',p:149,
 colores:[['Negro','#1C1917']],
 fotos:[{id:'looks/nat-002-modelo.webp',v:'Puesta'},{id:'looks/nat-002-detalle.webp',v:'Detalle del cierre'}],
 tipo:'sup',tallas:['S','M','L','XL'],medidas:{S:[104,68,63],M:[110,70,64],L:[116,72,65],XL:[122,74,66]},stock:{S:0,M:2,L:4,XL:1},
 modelo:'El modelo mide 1.75 m y usa talla M',
 desc:'Casaca negra con capucha, cierre, bolsillos laterales y forro de franela por dentro. Para las noches con garúa.',
 material:'100 % poliéster por fuera, forro de franela',calce:'Regular',cuidado:'Lavar a mano en agua fría. No usar secadora ni lejía.',
 look:[3,14]},
{id:3,cod:'NAT-003',n:'Polo básico blanco',c:'basicos',p:35,
 colores:[['Blanco','#FFFFFF']],
 fotos:[{id:'looks/nat-003-modelo.webp',v:'Puesto'},{id:'looks/nat-003-gancho.webp',v:'En gancho'}],
 tipo:'sup',tallas:['S','M','L','XL'],medidas:{S:[94,68,19],M:[100,70,20],L:[106,72,21],XL:[112,74,22]},stock:{S:6,M:3,L:8,XL:2},
 modelo:'El modelo mide 1.75 m y usa talla M',
 desc:'El polo que combina con todo: cuello redondo y tela suave que no se transparenta.',
 material:'100 % algodón peinado',calce:'Regular',cuidado:'Lavar en máquina con agua fría. Planchar al revés.',
 look:[2,12]},
{id:4,cod:'NAT-004',n:'Conjunto urbano',c:'hombre',p:129,o:159,tag:'-20%',sale:1,
 colores:[['Gris plomo','#3C3B40']],
 fotos:[{id:'looks/nat-004-modelo.webp',v:'Puesto'},{id:'looks/nat-004-detalle.webp',v:'Detalle de la polera'}],
 tipo:'sup',tallas:['S','M','L','XL'],medidas:{S:[110,62,55],M:[116,64,56],L:[122,66,57],XL:[128,68,58]},stock:{S:2,M:4,L:3,XL:0},
 modelo:'El modelo mide 1.75 m y usa talla M',
 desc:'Polera con capucha y jogger del mismo color, en un solo pedido. Las medidas son de la polera.',
 material:'80 % algodón, 20 % poliéster (frisa)',calce:'Oversize',cuidado:'Lavar por separado en agua fría. No usar secadora.',
 look:[3,15]},
{id:5,cod:'NAT-005',n:'Camisa blanca clásica',c:'hombre',p:69,
 colores:[['Blanco','#FFFFFF']],
 fotos:[{id:'looks/nat-005-modelo.webp',v:'Puesta'},{id:'looks/nat-005-detalle.webp',v:'Detalle'}],
 tipo:'sup',tallas:['S','M','L','XL'],medidas:{S:[100,72,62],M:[106,74,63],L:[112,76,64],XL:[118,78,65]},stock:{S:4,M:5,L:2,XL:3},
 modelo:'',
 desc:'Camisa de manga larga con cuello clásico. Va igual con jean o con pantalón de vestir.',
 material:'100 % algodón popelina',calce:'Slim',cuidado:'Lavar en máquina a 30 °C. Planchar con la plancha tibia.',
 look:[14,2]},
{id:6,cod:'NAT-006',n:'Polo oversize',c:'basicos',p:39,
 colores:[['Negro','#1C1917']],
 fotos:[{id:'looks/polo-negro.webp',v:'Frente'}],
 tipo:'sup',tallas:['S','M','L','XL'],medidas:{S:[112,70,24],M:[118,72,25],L:[124,74,26],XL:[130,76,27]},stock:{S:5,M:6,L:4,XL:3},
 modelo:'El modelo mide 1.75 m y usa talla M',
 desc:'Polo de hombros caídos y tela gruesa que cae bonito. Pídelo en tu talla de siempre para el efecto holgado.',
 material:'100 % algodón jersey',calce:'Oversize',cuidado:'Lavar al revés en agua fría. Secar a la sombra.',
 look:[15,12]},
{id:7,cod:'NAT-007',n:'Chompas de colores',c:'oferta',p:62,o:89,tag:'-30%',sale:1,
 colores:[['Mostaza','#C98F1F']],
 fotos:[{id:'looks/nat-007-modelo.webp',v:'Puesta'},{id:'looks/nat-007-gancho.webp',v:'En gancho'}],
 tipo:'sup',tallas:['S','M','L','XL'],medidas:{S:[100,62,58],M:[106,64,59],L:[112,66,60],XL:[118,68,61]},stock:{S:1,M:0,L:0,XL:0},
 modelo:'La modelo mide 1.65 m y usa talla S',
 desc:'Chompa de punto grueso y cuello redondo, para las noches frías.',
 material:'70 % acrílico, 30 % lana',calce:'Regular',cuidado:'Lavar a mano en agua fría. Secar estirada en horizontal.',
 look:[12,16]},
{id:8,cod:'NAT-008',n:'Casaca roja con gorro',c:'hombre',p:139,tag:'Nuevo',
 colores:[['Rojo','#B91C1C']],
 fotos:[{id:'looks/nat-008-modelo.webp',v:'Puesta'},{id:'looks/nat-008-gancho.webp',v:'En gancho'}],
 tipo:'sup',tallas:['S','M','L','XL'],medidas:{S:[108,68,64],M:[114,70,65],L:[120,72,66],XL:[126,74,67]},stock:{S:2,M:3,L:1,XL:2},
 modelo:'El modelo mide 1.75 m y usa talla M',
 desc:'Casaca con capucha, cierre completo y puños ajustables. Liviana, pero abriga.',
 material:'100 % nailon por fuera, relleno de poliéster',calce:'Regular',cuidado:'Lavar a mano en agua fría. No planchar.',
 look:[14,3]},
{id:9,cod:'NAT-009',n:'Blusa estampada',c:'mujer',p:59,
 colores:[['Crema con flores','#F1ECDF']],
 fotos:[{id:'looks/nat-009-modelo.webp',v:'Puesta'},{id:'looks/nat-009-detalle.webp',v:'Detalle del estampado'}],
 tipo:'sup',tallas:['S','M','L','XL'],medidas:{S:[92,60,42],M:[96,62,43],L:[100,64,44],XL:[106,66,45]},stock:{S:4,M:3,L:2,XL:0},
 modelo:'La modelo mide 1.65 m y usa talla S',
 desc:'Blusa de manga corta con flores pequeñas. Fresca para el día y arreglada para salir.',
 material:'100 % viscosa',calce:'Regular',cuidado:'Lavar a mano sin retorcer. Planchar con la plancha tibia.',
 look:[13,12]},
{id:10,cod:'NAT-010',n:'Pack casual',c:'oferta',p:99,o:139,tag:'-29%',sale:1,
 colores:[['Terracota','#9A4A33']],
 fotos:[{id:'looks/nat-010-modelo.webp',v:'Puesto'},{id:'looks/nat-010-prendas.webp',v:'Las 2 prendas'}],
 tipo:'sup',tallas:['S','M','L','XL'],medidas:{S:[104,62,57],M:[110,64,58],L:[116,66,59],XL:[122,68,60]},stock:{S:3,M:2,L:2,XL:1},
 modelo:'',
 desc:'Chompa de cuello alto y jean celeste de corte recto, los dos en un solo pedido. Las medidas son de la chompa.',
 material:'Chompa: 100 % acrílico. Jean: 98 % algodón, 2 % elastano',calce:'Regular',cuidado:'Lavar por separado en agua fría. Secar a la sombra.',
 look:[3,6]},
{id:11,cod:'NAT-011',n:'Camisa celeste',c:'hombre',p:65,
 colores:[['Celeste','#B5D0F2']],
 fotos:[{id:'looks/nat-011-modelo.webp',v:'Puesta'},{id:'looks/nat-011-gancho.webp',v:'En gancho'}],
 tipo:'sup',tallas:['S','M','L','XL'],medidas:{S:[102,72,62],M:[108,74,63],L:[114,76,64],XL:[120,78,65]},stock:{S:0,M:0,L:0,XL:0},
 modelo:'El modelo mide 1.75 m y usa talla M',
 desc:'Camisa de manga larga, celeste, con cuello clásico y botones blancos.',
 material:'100 % algodón oxford',calce:'Regular',cuidado:'Lavar en máquina con agua fría. Planchar tibio.',
 look:[14,3]},
{id:12,cod:'NAT-012',n:'Jean wide leg celeste',c:'mujer',p:119,tag:'Nuevo',
 colores:[['Celeste','#A9C1DA']],
 fotos:[{id:'looks/nat-012-modelo.webp',v:'Puesto'},{id:'looks/nat-012-gancho.webp',v:'En gancho'}],
 tipo:'pant',tallas:['26','28','30','32'],medidas:{'26':[66,92,104],'28':[71,97,105],'30':[76,102,106],'32':[81,107,107]},stock:{'26':2,'28':4,'30':3,'32':1},
 modelo:'',
 desc:'Jean de tiro alto y pierna ancha, con lavado claro y sin roturas.',
 material:'98 % algodón, 2 % elastano',calce:'Regular',cuidado:'Lavar al revés en agua fría. No usar secadora.',
 look:[1,9]},
{id:13,cod:'NAT-013',n:'Pantalón palazzo verde',c:'mujer',p:89,
 colores:[['Verde oliva','#4D5B3A']],
 fotos:[{id:'looks/nat-013-modelo.webp',v:'Puesto'},{id:'looks/nat-013-detalle.webp',v:'Detalle de la pretina'}],
 tipo:'pant',tallas:['S','M','L','XL'],medidas:{S:[64,96,102],M:[68,100,103],L:[72,104,104],XL:[78,110,105]},stock:{S:2,M:3,L:0,XL:2},
 modelo:'La modelo mide 1.65 m y usa talla S',
 desc:'Pantalón de pierna amplia y tiro alto. Fresco y cómodo.',
 material:'55 % lino, 45 % algodón',calce:'Regular',cuidado:'Lavar a mano en agua fría. Planchar con vapor.',
 look:[9,6]},
{id:14,cod:'NAT-014',n:'Pantalón cargo',c:'hombre',p:115,
 colores:[['Beige','#B9A27E']],
 fotos:[{id:'looks/nat-014-modelo.webp',v:'Puesto'},{id:'looks/nat-014-detalle.webp',v:'Bolsillo lateral'}],
 tipo:'pant',tallas:['28','30','32','34'],medidas:{'28':[74,98,102],'30':[79,103,103],'32':[84,108,104],'34':[89,113,105]},stock:{'28':3,'30':2,'32':5,'34':1},
 modelo:'El modelo mide 1.75 m y usa talla 30',
 desc:'Pantalón beige con bolsillos grandes a los lados y pierna recta.',
 material:'100 % algodón drill',calce:'Regular',cuidado:'Lavar en máquina con agua fría. Secar a la sombra.',
 look:[8,2]},
{id:15,cod:'NAT-015',n:'Jogger básico gris',c:'basicos',p:55,
 colores:[['Gris jaspe','#8F8F92']],
 fotos:[{id:'looks/nat-015-modelo.webp',v:'Puesto'},{id:'looks/nat-015-gancho.webp',v:'En gancho'}],
 tipo:'pant',tallas:['S','M','L','XL'],medidas:{S:[66,98,98],M:[70,102,99],L:[74,106,100],XL:[80,112,101]},stock:{S:4,M:2,L:3,XL:2},
 modelo:'',
 desc:'Jogger de frisa con cordón en la cintura y puños en la basta. Para la casa, el gimnasio o la calle.',
 material:'80 % algodón, 20 % poliéster (frisa)',calce:'Slim',cuidado:'Lavar al revés en agua fría. No usar secadora.',
 look:[6,1]},
{id:16,cod:'NAT-016',n:'Chompa tejida marrón',c:'mujer',p:85,
 colores:[['Marrón','#7A4527']],
 fotos:[{id:'looks/nat-016-modelo.webp',v:'Puesta'},{id:'looks/nat-016-gancho.webp',v:'En gancho'}],
 tipo:'sup',tallas:['S','M','L','XL'],medidas:{S:[96,58,56],M:[100,60,57],L:[106,62,58],XL:[112,64,59]},stock:{S:2,M:3,L:2,XL:1},
 modelo:'La modelo mide 1.65 m y usa talla M',
 desc:'Chompa de punto grueso con trenzas al frente y cuello redondo.',
 material:'50 % lana de alpaca, 50 % acrílico',calce:'Regular',cuidado:'Lavar a mano en agua fría. Secar estirada en horizontal.',
 look:[12,9]},
{id:17,cod:'NAT-017',n:'Polerón gris con capucha',c:'hombre',p:99,
 colores:[['Gris','#A3A3A3']],
 fotos:[{id:'looks/poleron-gris.webp',v:'Frente'}],
 tipo:'sup',tallas:['S','M','L','XL'],medidas:{S:[108,66,60],M:[114,68,61],L:[120,70,62],XL:[126,72,63]},stock:{S:3,M:4,L:3,XL:2},
 modelo:'El modelo mide 1.75 m y usa talla M',
 desc:'Polerón de frisa con capucha, cordón y bolsillo canguro. Combina con jean o con jogger.',
 material:'80 % algodón, 20 % poliéster (frisa)',calce:'Regular',cuidado:'Lavar al revés en agua fría. No usar secadora.',
 look:[12,18]},
{id:18,cod:'NAT-018',n:'Jogger negro',c:'basicos',p:59,
 colores:[['Negro','#1C1917']],
 fotos:[{id:'looks/jogger-negro.webp',v:'Frente'}],
 tipo:'pant',tallas:['S','M','L','XL'],medidas:{S:[68,100,99],M:[72,104,100],L:[76,108,101],XL:[82,114,102]},stock:{S:4,M:4,L:3,XL:2},
 modelo:'',
 desc:'Jogger con pretina elástica, cordón, bolsillos a los lados y puños en la basta.',
 material:'80 % algodón, 20 % poliéster (frisa)',calce:'Regular',cuidado:'Lavar al revés en agua fría. No usar secadora.',
 look:[6,8]}
];
/* ===== CATÁLOGO DESDE GOOGLE SHEETS =====
   La hoja manda en: nombre, precio, precio_antes, categoria, tallas, tallas_agotadas, foto, disponible, etiqueta, orden y look.
   look: en qué look de "Arma tu salida" va la prenda (1, 2, 3 o 4). Si va en varios: "1 y 4".
   foto_gancho (opcional): foto en gancho de una prenda nueva, para su ficha.
   Lo demás (color, otras fotos, material y medidas) sale de la lista P de arriba, unido por id (NAT-001 = prenda 1).
   Si la hoja no carga: último catálogo guardado en el navegador y, si no hay, la lista P. */
var SHEET='https://docs.google.com/spreadsheets/d/e/2PACX-1vRXjpkOKggMn6F6UtCkuyh0G_SAgSSXmV0-WrEFVqd-FBxr4XNPFACbz58j_RSLCPi0pl1DsbpsHqLH/pub?gid=493965349&single=true&output=csv';
var cart=[],BASE=P,cartAviso='';
/* prueba local: ?csv=archivo.csv (solo archivos de esta misma página) */
var csvPrueba=(location.search.match(/[?&]csv=([\w\-\/]+\.csv)(?:&|$)/)||[])[1];
var CACHE='nativa-catalogo-v3'+(csvPrueba?'-prueba':'');
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function soles(n){n=Math.round(n*100)/100;return 'S/ '+(n%1?n.toFixed(2):n)}
function byId(id){return P.find(function(p){return p.id==id})}
function vis(x){return !!x&&!x.hidden}
function pct(x){return x.o>x.p?Math.round((1-x.p/x.o)*100):0}
function norm(s){return String(s==null?'':s).trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ')}
/* lector de CSV: aguanta comas y saltos de línea dentro de comillas, "" como comilla, BOM y ; como separador */
function parseCSV(t){t=String(t).replace(/^\uFEFF/,'');var l1=t.split(/\r?\n/)[0],sep=l1.indexOf(',')<0&&l1.indexOf(';')>-1?';':',';
var rows=[],row=[],f='',q=false,c;
for(var i=0;i<t.length;i++){c=t[i];
if(q){if(c==='"'){if(t[i+1]==='"'){f+='"';i++}else q=false}else f+=c}
else if(c==='"'&&f==='')q=true;
else if(c===sep){row.push(f);f=''}
else if(c==='\n'||c==='\r'){if(c==='\r'&&t[i+1]==='\n')i++;row.push(f);rows.push(row);row=[];f=''}
else f+=c}
if(f!==''||row.length){row.push(f);rows.push(row)}
return rows}
/* "S/ 95,50" → 95.5 · "1.200" → 1200 · texto sin número → NaN */
function num(s){s=String(s==null?'':s).replace(/s\/\.?|pen|soles?/gi,'').replace(/[^\d.,]/g,'');if(!s)return NaN;
var c=s.lastIndexOf(','),d=s.lastIndexOf('.');
if(c>-1&&d>-1)s=c>d?s.replace(/\./g,'').replace(',','.'):s.replace(/,/g,'');
else if(c>-1)s=/^\d*,\d{1,2}$/.test(s)?s.replace(',','.'):s.replace(/,/g,'');
else if(d>-1&&(/\.\d{3}$/.test(s)||s.split('.').length>2))s=s.replace(/\./g,'');
return parseFloat(s)}
function siNo(s,def){s=norm(s).replace(/[.!]/g,'');if(!s)return def;
if(/^(si|s|x|1|yes|y|true|verdadero|ok|✓|✔)$/.test(s))return true;
if(/^(no|n|0|false|falso|-)$/.test(s))return false;return def}
function tallasDe(s){s=String(s||'').replace(/^\s*tallas?\s*:?\s*/i,'');var a=s.split(/[,;\/|]+/),out=[];if(a.length===1)a=a[0].trim().split(/\s+/);
a.forEach(function(t){t=t.trim().toUpperCase();if(!t)return;if(/^(UNICA|ÚNICA|U|STD|ESTANDAR|ESTÁNDAR)$/.test(t))t='Única';if(out.indexOf(t)<0)out.push(t)});return out}
function catDe(s){s=norm(s);var m={mujer:'mujer',mujeres:'mujer',dama:'mujer',damas:'mujer',hombre:'hombre',hombres:'hombre',caballero:'hombre',caballeros:'hombre',basico:'basicos',basicos:'basicos',oferta:'oferta',ofertas:'oferta'};return m[s]||s.replace(/[^a-z0-9]+/g,'-')}
/* foto: archivo de esta página, link normal de imagen o link compartido de Google Drive.
   Los enlaces de fotos de banco que queden en la hoja no se usan: sale la foto de la lista P. */
function normFoto(s){s=String(s||'').trim();if(!s)return '';
var m=s.match(/(?:drive|docs)\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:.*&)?id=|thumbnail\?(?:.*&)?id=)([\w-]{20,})/)||s.match(/googleusercontent\.com\/d\/([\w-]{20,})/);
if(m)return 'drive:'+m[1];
s=s.replace(/^https?:\/\/nativa-demo\.vercel\.app\//i,''); /* fotos guardadas en esta misma página */
if(/^https?:\/\/(images|plus)\.unsplash\.com\//i.test(s))return '';
if(/^https?:\/\/\S+$/i.test(s)||/^[\w\-\/]+\.(jpe?g|png|webp|avif|gif)$/i.test(s))return s;
return ''}
/* color de fondo de cada prenda: tiene que contrastar con ella */
var FON={1:'rosa',2:'arena',3:'celeste',4:'rosa',5:'celeste',6:'rosa',7:'arena',8:'celeste',9:'rosa',10:'arena',11:'rosa',12:'arena',13:'rosa',14:'celeste',15:'arena',16:'celeste',17:'rosa',18:'arena'};
function fondo(x){return '--c:var(--'+(FON[x.id]||['arena','rosa','celeste'][String(x.id).length%3])+')'}
function foto(f,w){var s=f&&f.id||'';if(!s)return '';
if(s.indexOf('drive:')===0)return 'https://lh3.googleusercontent.com/d/'+s.slice(6)+'=w'+w;
if(/^looks\/[\w-]+\.webp$/.test(s))return '/'+(w<=440?s.replace('.webp','-s.webp'):s);
if(/^https?:/.test(s)||/[.\/]/.test(s))return s;
return ''}
/* foto rota o vacía: cuadro gris con el nombre */
function noFoto(img){if(img.classList.contains('b')){img.remove();return}
var d=document.createElement('span'),t=img.getAttribute('data-nf')||img.alt||'';d.className=(img.className+' nofoto').trim();d.textContent=t;
if(t){d.setAttribute('role','img');d.setAttribute('aria-label',t)}else d.setAttribute('aria-hidden','true');img.replaceWith(d)}
document.addEventListener('error',function(e){var t=e.target;if(t&&t.tagName==='IMG')noFoto(t)},true);
function imgTag(f,w,attrs,nf){var s=foto(f,w);return s?'<img src="'+esc(s)+'" '+attrs+(nf?' data-nf="'+esc(nf)+'"':'')+'>':'<span class="nofoto" role="img" aria-label="'+esc(nf||'Foto no disponible')+'">'+esc(nf||'')+'</span>'}

var ALIAS={codigo:'id',cod:'id',prenda:'nombre',precio_anterior:'precio_antes',antes:'precio_antes',precio_normal:'precio_antes',categorias:'categoria',talla:'tallas',agotadas:'tallas_agotadas',talla_agotada:'tallas_agotadas',tallas_agotada:'tallas_agotadas',imagen:'foto',fotos:'foto',foto_url:'foto',visible:'disponible',activo:'disponible',etiquetas:'etiqueta',posicion:'orden',looks:'look',gancho:'foto_gancho',puesta:'foto_puesta'};
function idKey(s){return String(s==null?'':s).trim().toUpperCase().replace(/\s+/g,'')}
/* lee el texto de la hoja; devuelve las filas buenas o null si no sirve */
function leerHoja(t){var r=parseCSV(t);if(r.length<2)return null;
var h=r[0].map(function(x){var k=norm(x).replace(/[\s-]+/g,'_');return ALIAS[k]||k});
function col(n){return h.indexOf(n)}
if(col('id')<0||col('nombre')<0||col('precio')<0){console.warn('Catálogo: a la hoja le faltan las columnas id, nombre o precio.');return null}
var vistos={},out=[];
r.slice(1).forEach(function(c,i){function g(n){var j=col(n);return j<0||c[j]==null?'':String(c[j]).trim()}
if(!c.join('').trim())return;
var id=idKey(g('id')),n=g('nombre').replace(/\s+/g,' ').slice(0,80),p=num(g('precio')),fila=i+2;
if(!id||!n||!(p>0)){console.warn('Catálogo: la fila '+fila+' no tiene id, nombre o precio válido; no se muestra.');return}
if(vistos[id]){console.warn('Catálogo: el id '+id+' está repetido (fila '+fila+'); se usa la primera fila.');return}vistos[id]=1;
var o=num(g('precio_antes')),ts=tallasDe(g('tallas'));if(!ts.length)ts=['Única'];
var ag=tallasDe(g('tallas_agotadas')).filter(function(t){return ts.indexOf(t)>-1}),ord=num(g('orden'));
var et=g('etiqueta').replace(/\s+/g,' ').slice(0,24);if(/^-?\s*\d+\s*%$/.test(et))et='';
/* demo sin ventas reales: no se muestran etiquetas que digan lo contrario. En una tienda real, quita esta línea. */
if(/vendid|ventas/i.test(et))et='';
out.push({id:id,n:n,p:Math.round(p*100)/100,o:o>p?Math.round(o*100)/100:0,c:catDe(g('categoria')),t:ts,a:ag,f:normFoto(g('foto')),fg:normFoto(g('foto_gancho')),fp:normFoto(g('foto_puesta')),d:siNo(g('disponible'),true),e:et,ord:isFinite(ord)?ord:1e9,i:i,lk:col('look')<0?null:(g('look').match(/\d+/g)||[]).map(Number)})});
return out.length?out:null}
function baseDe(id){var b=BASE.find(function(x){return x.cod===id}),m;if(b)return b;m=id.match(/^(?:NAT-?)?0*(\d+)$/);return m?BASE.find(function(x){return x.id==+m[1]}):null}
/* looks de respaldo, por si la hoja no carga o no tiene la columna look */
var LKBASE={3:[2],6:[3],8:[2],12:[1,4],16:[4],17:[1],18:[2,3]};
/* une las filas de la hoja con los datos de la web */
function armar(rows){var usados={},lista=[];
rows.slice().sort(function(a,b){return a.ord-b.ord||a.i-b.i}).forEach(function(r){
var b=baseDe(r.id);if(b&&usados[b.id]){console.warn('Catálogo: '+r.id+' repite una prenda que ya está en la hoja.');return}
var x=b?Object.assign({},b):{id:r.id,cod:r.id,colores:[],look:[],nueva:1};
x.fg=r.fg||'';x.fp=r.fp||'';x.n=r.n;x.p=r.p;x.o=r.o;x.c=r.c;x.tag=r.e;x.tallas=r.t;x.stock={};x.hidden=!r.d;x.lks=r.lk||(b&&LKBASE[b.id])||[];
r.t.forEach(function(t){x.stock[t]=r.a.indexOf(t)<0?1:0});
if(b){usados[b.id]=1;if(r.f&&r.f!==b.fotos[0].id){x.fotos=[{id:r.f,v:'Frente'}];x.otra=1}}else x.fotos=[{id:r.f,v:'Frente'}];
lista.push(x)});
BASE.forEach(function(b){if(!usados[b.id])lista.push(Object.assign({},b,{hidden:true}))});
return lista}
/* datos de la web convertidos al mismo formato de la hoja */
var baseRows=BASE.map(function(b,i){return {id:b.cod,n:b.n,p:b.p,o:b.o||0,c:b.c,t:b.tallas,a:b.tallas.filter(function(t){return !(b.stock[t]>0)}),f:b.fotos[0].id,d:true,e:/%$/.test(b.tag||'')?'':b.tag||'',ord:i,i:i}});
function guardado(){try{var c=JSON.parse(localStorage.getItem(CACHE));if(c&&c.rows&&c.rows.length&&c.rows.every(function(r){return r.id&&r.n&&r.p>0&&r.t&&r.a}))return c.rows}catch(e){}return null}
P=armar(guardado()||baseRows);

function total(x){return x.tallas.reduce(function(a,t){return a+(x.stock[t]||0)},0)}
/* abre WhatsApp una sola vez aunque toquen dos veces; si la app bloquea ventanas nuevas, lo abre en la misma */
/* el número sale del enlace de WhatsApp del pie de index.html: se cambia solo ahí */
var WA=(document.getElementById('wa').href.match(/wa\.me\/(\d{9,15})/)||[])[1],waFin=0;
function abreWA(msg){if(!WA){aviso('Falta configurar el número de WhatsApp de la tienda.',5000);return}if(Date.now()<waFin)return;waFin=Date.now()+2500;
var u='https://wa.me/'+WA+'?text='+encodeURIComponent(msg),w=window.open(u,'_blank');
if(w){w.opener=null;aviso('Abrimos WhatsApp. Revisa el mensaje y envíalo: ahí te confirmamos stock y entrega.',6000)}else location.href=u}
/* datos para Google: un Product por prenda visible, con el precio y el stock de la hoja. Se rehace cuando la hoja cambia. */
function datosPrendas(vs){var W='https://nativa-demo.vercel.app/',CT={mujer:'Ropa de mujer',hombre:'Ropa de hombre',basicos:'Ropa básica',oferta:'Ofertas de ropa'},el=document.getElementById('ldPrendas');
if(!el){el=document.createElement('script');el.type='application/ld+json';el.id='ldPrendas';document.head.appendChild(el)}
el.textContent=JSON.stringify({'@context':'https://schema.org','@graph':vs.map(function(x){
var f=typeof corte==='function'&&corte(x)?'/ropa/p'+cod3(x.id)+'.webp':foto(x.fotos[0],1200),o={'@type':'Product','@id':W+'#'+x.cod,name:x.n,sku:x.cod,description:x.desc||x.n+' de Nativa, tienda de ropa en Huánuco con envíos a todo el Perú.',category:CT[x.c]||'Ropa',brand:{'@type':'Brand',name:'Nativa'},
offers:{'@type':'Offer',url:W+'#catalogo',price:x.p.toFixed(2),priceCurrency:'PEN',availability:'https://schema.org/'+(total(x)?'InStock':'OutOfStock'),itemCondition:'https://schema.org/NewCondition',seller:{'@id':W+'#tienda'}}};
if(f)o.image=new URL(f,W).href;if(x.material)o.material=x.material;
if(x.colores&&x.colores.length)o.color=x.colores.map(function(c){return c[0]}).join(', ');return o})}).replace(/</g,'\\u003c')}

/* ===== FOTOS PUESTAS =====
   /ropa/pNNN.webp: cada prenda puesta, de cuerpo entero y sin fondo, todas a la misma escala (la -s es la chica).
   Si la hoja trae otra foto para una prenda, se muestra esa foto tal cual. */
function $f(id){return document.getElementById(id)}
function reduceM(){return matchMedia('(prefers-reduced-motion: reduce)').matches}
function cod3(id){return ('00'+id).slice(-3)}
function minus(s){return s.charAt(0).toLowerCase()+s.slice(1)}
function esPant(x){return x.tipo==='pant'}
function corte(x){return typeof x.id==='number'&&x.id<19&&!x.otra}
function recorte(n,sz,alt,ex){return '<img class="cu" src="/ropa/'+n+'.webp" srcset="/ropa/'+n+'-s.webp 380w,/ropa/'+n+'.webp 760w" sizes="'+sz+'" width="760" height="1469" alt="'+esc(alt||'')+'" data-nf="'+esc(alt||'')+'" '+(ex||'')+'>'}
function puesta(x,sz,alt,ex){return corte(x)?recorte('p'+cod3(x.id),sz,alt,ex):imgTag(x.fotos[0],sz.indexOf('px')>0?440:900,(ex||'')+' alt="'+esc(alt||'')+'"',x.n)}
/* fotos en gancho: /perchero/nat-NNN.webp y su grande -g. Ancho de cada una (alto 640) */
var AN={3:495,6:509,7:464,8:545,11:470,12:334,15:270,16:451,17:508,18:253};
function cuelga(x){return vis(x)&&(!!x.fg||(corte(x)&&!!AN[x.id]))}
function srcG(x,g){return x.fg?foto({id:x.fg},g?900:440):'/perchero/nat-'+cod3(x.id)+(g?'-g':'')+'.webp'}
var PIE='(Mensaje enviado desde la demo de nuByte)';
function firme(b){if(b)b.focus({preventScroll:true})}

/* ===== TALLAS: una tabla con cada medida en su columna =====
   ancho, cintura y cadera se muestran de lado a lado (la mitad del contorno de la lista P). */
var COL={sup:['Ancho','Largo','Manga'],pant:['Cintura','Cadera','Largo']};
function med(x,t){var m=x.medidas&&x.medidas[t];return m?(esPant(x)?[m[0]/2,m[1]/2,m[2]]:[m[0]/2,m[1],m[2]]):null}
function cm(n){return String(Math.round(n*10)/10).replace('.',',')+' cm'}
function conMedidas(x){return !!x.medidas&&x.tallas.some(function(t){return x.medidas[t]})}
function botones(x,t,todas){return x.tallas.map(function(s){var o=!(x.stock[s]>0);return '<button type="button" data-t="'+esc(s)+'" aria-pressed="'+(s===t&&(todas||!o))+'"'+(o?(todas?'':' disabled')+' aria-label="Talla '+esc(s)+', agotada"':'')+'>'+esc(s)+'</button>'}).join('')}
/* ancho de la letra gigante según la talla. XL va angosta porque son dos letras */
function anchoT(x,t){return ({XS:50,S:58,M:74,L:92,XL:66,XXL:54}[t]||(/^\d+$/.test(t)?[52,58,64,70][Math.min(3,Math.max(0,x.tallas.indexOf(t)))]:50))+'%'}
function tabla(x,t){if(!conMedidas(x))return '<div class="sz" role="group" aria-label="Elige tu talla">'+botones(x,t)+'</div>';var c=COL[x.tipo];
return '<div class="tb" role="group" aria-label="Elige tu talla"><div class="he" aria-hidden="true"><span>Talla</span>'+c.map(function(k){return '<span>'+k+'</span>'}).join('')+'</div>'+x.tallas.map(function(s){var m=med(x,s),o=!(x.stock[s]>0);
return '<button type="button" data-t="'+esc(s)+'" aria-pressed="'+(s===t)+'"'+(o?' disabled':'')+'><b><span class="sr">Talla </span>'+esc(s)+'</b>'+(m?m.map(function(v,i){return '<span><i class="sr">, '+minus(c[i])+' </i>'+(o&&i===2?'<em>Agotada</em>':cm(v))+'</span>'}).join(''):'')+'</button>'}).join('')+'</div><p class="nota">Medidas de la prenda estirada, de lado a lado. Pueden variar un poco por la confección.</p>'}

/* ===== LOOKS (edítalo aquí) =====
   Las prendas de cada look salen de la columna "look" de la hoja.
   piezas: [nombre, cómo reconocerla en la hoja]. q: con quién se ve (h hombre, m mujer).
   DESC: descuento por llevar el look completo (0.10 = 10 %). Si falta una pieza, no hay descuento.
   Una prenda que ya está en oferta no recibe además el descuento del look. */
var DESC=0.10;
var PB=[
{k:1,q:'h',n:'Para la U',piezas:[['polerón gris',/poler.*gris/],['jean celeste',/jean.*celeste/]]},
{k:2,q:'h',n:'Salida de viernes',piezas:[['casaca roja',/casaca.*roja/],['jogger negro',/jogger.*negro/],['polo blanco',/polo.*blanco/]]},
{k:3,q:'h',n:'Full negro',piezas:[['polo negro oversize',/polo.*oversize/],['jogger negro',/jogger.*negro/]]},
{k:4,q:'m',n:'Domingo tranqui',piezas:[['chompa marrón',/chompa.*marron/],['jean celeste',/jean.*celeste/]]}
];
/* prendas del look que hoy están en la hoja y con stock. completo: están todas */
function pbDatos(L){var xs=P.filter(function(x){return vis(x)&&total(x)&&x.lks.indexOf(L.k)>-1}),its=[];
L.piezas.forEach(function(z){var x=xs.find(function(y){return its.indexOf(y)<0&&z[1].test(norm(y.n))});if(x)its.push(x)});
var sum=its.reduce(function(a,x){return a+x.p},0),sin=its.reduce(function(a,x){return a+(pct(x)?0:x.p)},0),ok=its.length===L.piezas.length,ah=ok?Math.round(sin*DESC):0;
return {its:its,completo:ok,sum:sum,ah:ah,tot:sum-ah}}
/* descuentos de una lista [{id,q}]: cuenta cuántos looks completos hay, sin usar una prenda dos veces */
function descuentos(l){var hay={},r=[];l.forEach(function(c){hay[c.id]=(hay[c.id]||0)+c.q});
PB.map(function(L){return {L:L,d:pbDatos(L)}}).filter(function(o){return o.d.completo&&o.d.ah>0}).sort(function(a,b){return b.d.ah-a.d.ah}).forEach(function(o){
var n=Math.min.apply(null,o.d.its.map(function(x){return hay[x.id]||0}));if(n>0){o.d.its.forEach(function(x){hay[x.id]-=n});r.push({n:o.L.n,v:n,ah:o.d.ah*n})}});return r}
function cuentas(l){var s=l.reduce(function(a,c){return a+c.p*c.q},0),d=descuentos(l),h=d.reduce(function(a,x){return a+x.ah},0);return {sub:s,d:d,ah:h,tot:s-h}}

/* ===== EL MENSAJE ===== */
function mensaje(saludo,l,resto){var c=cuentas(l);
return saludo+'\n'+l.map(function(i){return '• '+(i.l?'Letra '+i.l+': ':'')+i.q+' x '+i.n+' ('+i.cod+'), talla '+i.t+': '+(i.q>1?soles(i.p)+' c/u = ':'')+soles(i.p*i.q)}).join('\n')+
(c.ah?'\n*Subtotal:* '+soles(c.sub)+c.d.map(function(x){return '\n*Descuento look '+x.n+(x.v>1?' x '+x.v:'')+' (10 %):* − '+soles(x.ah)}).join(''):'')+
'\n*Total:* '+soles(c.tot)+(c.ah?'':' (sin descuento)')+'\n'+resto+'\n'+PIE}
function linea(x,t){return {id:x.id,n:x.n,cod:x.cod,p:x.p,t:t,q:1}}
function directo(l){abreWA(mensaje('Hola Nativa, quiero hacer este pedido:',l,'*Ciudad:* (escribe aquí tu ciudad)\n'))}
function avisa(x,t){abreWA('Hola Nativa, quiero que me avisen cuando llegue esta prenda:\n• '+x.n+' ('+x.cod+')'+(t?', talla '+t:'')+'\n\n'+PIE)}

/* ===== ARMA TU SALIDA =====
   Capas en /ropa: aNNN = de la cabeza a la basta de la prenda de arriba; bNNN = pantalón y zapatillas.
   Solo están las que calzan: [id de la prenda, capa, color de su mitad]. */
var MZ={h:{ar:[[1,'a001','rosa'],[17,'a017','ocre'],[8,'a008','celeste'],[3,'a003','celeste'],[2,'a002','arena'],[6,'a006','rosa']],ab:[[14,'b014','verde'],[12,'b012h','verde'],[18,'b018','guinda'],[15,'b015','guinda']]},
m:{ar:[[7,'a007','celeste'],[16,'a016','rosa'],[9,'a009','ocre']],ab:[[13,'b013','guinda'],[12,'b012','verde'],[18,'b018m','guinda']]}};
var mz={q:'h',ar:8,ab:12,t:{},mas:false},mzS=$f('salida'),IMG={ar:$f('mzA'),ab:$f('mzB')};
function mzL(z){return MZ[mz.q][z].filter(function(a){return vis(byId(a[0]))})}
function mzLook(){var f=null;PB.forEach(function(L){var d=pbDatos(L),i=d.its.map(function(x){return x.id});if(!f&&d.completo&&i.indexOf(mz.ar)>-1&&i.indexOf(mz.ab)>-1)f={L:L,d:d,ex:d.its.filter(function(x){return x.id!==mz.ar&&x.id!==mz.ab})}});return f}
function mzIts(){var k=mzLook(),r=[byId(mz.ar),byId(mz.ab)];if(k&&mz.mas)r=r.concat(k.ex);return r}
/* pone la foto cuando ya está descargada, para que la persona nunca quede a medias */
function mzFoto(z,capa,n){var im=IMG[z],u='/ropa/'+capa+'.webp',ch='/ropa/'+capa+'-s.webp 380w,'+u+' 760w',sz='(max-width:760px) 290px,440px';im.alt=n;if(im.dataset.u===u)return;im.dataset.u=u;
if(!im.getAttribute('src')){im.sizes=sz;im.srcset=ch;im.src=u;return}
var p=new Image();p.sizes=sz;p.srcset=ch;p.src=u;var va=function(){if(im.dataset.u===u){im.srcset=ch;im.src=u}};p.decode?p.decode().then(va,va):p.onload=va}
function mzArma(){['ar','ab'].forEach(function(z){var l=mzL(z);if(l.length&&!l.some(function(a){return a[0]===mz[z]}))mz[z]=l[l.length>1?1:0][0]});
if(!mzL('ar').length||!mzL('ab').length){mzS.hidden=true;return}mzS.hidden=false;mzPinta()}
function mzFila(x,t,ex){var a=mz.t[x.id];if(a&&!(x.stock[a]>0))delete mz.t[x.id];
return '<div class="it'+(ex?' ex':'')+'" data-id="'+esc(x.id)+'"><div class="no">'+t+'<span>'+(pct(x)?'<s>'+soles(x.o)+'</s> ':'')+soles(x.p)+'</span></div>'+(ex&&!mz.mas?'':'<div class="sz" role="group" aria-label="Talla de '+esc(minus(x.n))+'">'+botones(x,mz.t[x.id])+'</div>')+(total(x)?'':'<p class="nota">Agotada por ahora.</p>')+'</div>'}
function mzPinta(av){var k=mzLook();if(!k)mz.mas=false;
['ar','ab'].forEach(function(z){var a=mzL(z).find(function(y){return y[0]===mz[z]});mzFoto(z,a[1],byId(a[0]).n);$f(z==='ar'?'z1':'z2').style.backgroundColor='var(--'+a[2]+')';if(z==='ab')mzS.style.backgroundColor='var(--'+a[2]+')';else mzS.classList.toggle('oc',a[2]==='ocre')});
var n=function(x){return '<button type="button" data-open="'+esc(x.id)+'">'+esc(x.n)+'</button>'},c=cuentas(mzIts().map(function(x){return linea(x,'')}));
$f('op1').innerHTML=mzFila(byId(mz.ar),n(byId(mz.ar)));
$f('op2').innerHTML=mzFila(byId(mz.ab),n(byId(mz.ab)))+(k?k.ex.map(function(x){return mzFila(x,'<label class="mas"><input type="checkbox" data-mas'+(mz.mas?' checked':'')+'><span>Con '+esc(minus(x.n))+'</span></label>',1)}).join(''):'');
$f('mzTo').textContent=soles(c.tot);
$f('mzAv').textContent=av||(c.ah?'Look «'+c.d[0].n+'»: por separado '+soles(c.sub)+', ahorras '+soles(c.ah)+'.':k&&k.ex.length?'Con el '+minus(k.ex[0].n)+' completas el look «'+k.L.n+'» y ahorras '+soles(k.d.ah)+'.':'Elige la talla de cada prenda.');
$f('lks').querySelectorAll('button').forEach(function(b){b.setAttribute('aria-pressed',!!(k&&b.dataset.k==k.L.k&&(mz.mas||!k.ex.length)))})}
function mzLooks(){$f('lks').innerHTML=PB.map(function(L){var d=pbDatos(L);return d.completo?'<button type="button" data-k="'+L.k+'" aria-pressed="false">'+L.n+'<span>'+soles(d.tot)+'</span></button>':''}).join('');$f('looks').hidden=!$f('lks').children.length}
function mzQ(q){mz.q=q;mzS.querySelectorAll('[data-q]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.q===q)})}
function mzPaso(z,d){var l=mzL(z).map(function(a){return a[0]});mz[z]=l[(l.indexOf(mz[z])+d+l.length)%l.length];mzPinta()}
function mzCaja(z){return z==='ar'?$f('op1'):$f('op2')}
mzS.addEventListener('click',function(e){var t=e.target,q=t.closest('[data-q]'),k=t.closest('[data-k]'),fl=t.closest('.fl'),s=t.closest('.op .sz button'),b=t.closest('[data-mz]');
if(q&&q.dataset.q!==mz.q){mzQ(q.dataset.q);mz.ar=mz.ab=0;mz.mas=false;mzArma()}
else if(k){var L=PB.find(function(y){return y.k==k.dataset.k}),i=pbDatos(L).its;mzQ(L.q);mz.ar=i[0].id;mz.ab=i[1].id;mz.mas=i.length>2;mzPinta()}
else if(fl)mzPaso(fl.dataset.z,+fl.dataset.d);
else if(s&&!s.disabled){var d=s.closest('.it').dataset.id;mz.t[d]=s.dataset.t;mzPinta();firme(mzS.querySelector('.it[data-id="'+d+'"] [data-t="'+s.dataset.t+'"]'))}
else if(b){var its=mzIts(),f=its.filter(function(x){return !mz.t[x.id]});
if(f.length){var ag=f.find(function(x){return !total(x)});mzPinta(ag?ag.n+' está agotada. Prueba con otra.':'Falta la talla de: '+f.map(function(x){return minus(x.n)}).join(', ').replace(/, ([^,]*)$/,' y $1')+'.');f.forEach(function(x){mzS.querySelector('.it[data-id="'+x.id+'"]').classList.add('falta')});var y=mzS.querySelector('.falta .sz button:not(:disabled)');if(y)y.focus();return}
var li=its.map(function(x){return linea(x,mz.t[x.id])});if(b.dataset.mz==='wa'){directo(li);return}
if(b._e)return;b._e=1;var av='';li.forEach(function(c){mete(byId(c.id),c.t);av=cartAviso||av});cartAviso=av;render();openCart(true)}});
mzS.addEventListener('change',function(e){if(e.target.matches('[data-mas]')){mz.mas=e.target.checked;mzPinta();firme(mzS.querySelector('[data-mas]'))}});
/* con el dedo: deslizar sobre la persona cambia la prenda de esa mitad */
(function(){var c=$f('mzE'),x0=null,z;c.addEventListener('pointerdown',function(e){x0=e.clientX;var b=c.getBoundingClientRect();z=(e.clientY-b.top)/b.height<.52?'ar':'ab'});
c.addEventListener('pointerup',function(e){if(x0!==null&&Math.abs(e.clientX-x0)>36)mzPaso(z,e.clientX<x0?1:-1);x0=null});c.addEventListener('pointercancel',function(){x0=null})})();

/* ===== CATÁLOGO ===== */
var g=$f('grid'),fil='todo',NOM={todo:'Todo',mujer:'Mujer',hombre:'Hombre',basicos:'Básicos',oferta:'Ofertas'};
function deFil(x){return fil==='todo'||deCat(x,fil)}
function tallasTxt(x){return x.tallas.filter(function(t){return x.stock[t]>0}).map(esc).join(' ')}
function caja(x,sz,alt,ex,cl){return '<span class="f'+(cl?' '+cl:esPant(x)&&corte(x)?' pa':'')+'" style="'+fondo(x)+'">'+puesta(x,sz,alt,ex||'loading="lazy" decoding="async"')+'</span>'}
function cardHTML(x,cl,sz,fc){var out=!total(x),d=pct(x);
return '<button type="button" class="p'+(cl?' '+cl:'')+'" data-open="'+esc(x.id)+'">'+caja(x,sz||'(max-width:760px) 46vw,(max-width:1050px) 31vw,23vw','','',fc)+'<span class="d"><span>'+esc(x.n)+'<small>'+(out?'Agotada, pide aviso':'Tallas '+tallasTxt(x)+(d?'. Oferta':''))+'</small></span><span class="gr">'+(d?'<s><span class="sr">antes </span>'+soles(x.o)+'</s>':'')+soles(x.p)+'</span></span></button>'}
/* recién llegado: las que la hoja marca como "Nuevo"; si son menos de 3, completa con las demás */
function drawNuevo(){var vs=P.filter(function(x){return vis(x)&&total(x)}),n=vs.filter(function(x){return /nuev/i.test(x.tag||'')});n=n.concat(vs.filter(function(x){return n.indexOf(x)<0})).slice(0,3);
/* la primera va grande: mejor una prenda de arriba */
var i=n.findIndex(function(x){return x.id===8});if(i<0)i=Math.max(0,n.findIndex(function(x){return !esPant(x)}));if(n.length)n.unshift(n.splice(i,1)[0]);
$f('nuevo').hidden=!n.length;$f('nu').innerHTML=n.map(function(x,j){return cardHTML(x,'abe'[j],['(max-width:760px) 92vw,38vw','(max-width:760px) 54vw,30vw','(max-width:760px) 36vw,22vw'][j],j===2||j===0?'ent':'')}).join('')}
/* colecciones: la que tocas filtra el catálogo */
var COLE=[['mujer',9,'celeste'],['hombre',2,'rosa'],['basicos',3,'ocre'],['oferta',10,'arena']];
function drawCole(){$f('co').innerHTML=COLE.filter(function(c){return P.some(function(x){return vis(x)&&(x.c===c[0]||c[0]==='oferta'&&pct(x))})}).map(function(c,i){return '<li><button type="button" data-c="'+c[0]+'"'+(i?'':' class="on"')+'>'+NOM[c[0]]+'</button></li>'}).join('');var b=$f('co').querySelector('button');$f('colecciones').hidden=!b;if(b)verCole(b.dataset.c)}
function verCole(k){var c=COLE.find(function(y){return y[0]===k}),x=byId(c[1]);if(!vis(x)||!deCat(x,k))x=P.find(function(y){return vis(y)&&deCat(y,k)});
$f('co').querySelectorAll('button').forEach(function(b){b.classList.toggle('on',b.dataset.c===k)});var f=$f('cf');if(f.dataset.x===String(x.id))return;f.dataset.x=x.id;f.style.backgroundColor='var(--'+c[2]+')';f.innerHTML=puesta(x,'(max-width:760px) 92vw,34vw','','loading="lazy"')}
function deCat(x,k){return x.c===k||(k==='oferta'&&pct(x)>0)}
['pointerover','focusin'].forEach(function(ev){$f('co').addEventListener(ev,function(e){var b=e.target.closest('button');if(b)verCole(b.dataset.c)})});
$f('co').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;verCole(b.dataset.c);limpia();fil=b.dataset.c;drawGrid();$f('catalogo').scrollIntoView();firme($f('filters').querySelector('[data-f="'+fil+'"]'))});
function limpia(){fil='todo';$f('fT').value='';$f('fB').value=''}
function drawGrid(){var vs=P.filter(vis),cs=['todo'];['mujer','hombre','basicos','oferta'].forEach(function(c){if(vs.some(function(x){return x.c===c||(c==='oferta'&&pct(x))}))cs.push(c)});
vs.forEach(function(x){if(x.c&&cs.indexOf(x.c)<0){cs.push(x.c);NOM[x.c]=x.c.charAt(0).toUpperCase()+x.c.slice(1).replace(/-/g,' ')}});if(cs.indexOf(fil)<0)fil='todo';
$f('filters').innerHTML=cs.map(function(c){return '<button type="button" data-f="'+esc(c)+'" aria-pressed="'+(c===fil)+'">'+esc(NOM[c])+'</button>'}).join('');
var st=$f('fT'),v=st.value,ts=[];vs.forEach(function(x){x.tallas.forEach(function(t){if(ts.indexOf(t)<0)ts.push(t)})});var O=['XS','S','M','L','XL','XXL'];ts.sort(function(a,b){var i=O.indexOf(a),j=O.indexOf(b);return (i<0?99:i)-(j<0?99:j)||String(a).localeCompare(b,'es',{numeric:true})});
st.innerHTML='<option value="">Mi talla</option>'+ts.map(function(t){return '<option'+(t===v?' selected':'')+'>'+esc(t)+'</option>'}).join('');
var t=st.value,w=norm($f('fB').value).split(' ').filter(Boolean).map(function(p){return p.length>4?p.replace(/e?s$/,''):p}),o=$f('fO').value,
xs=vs.filter(function(x){var h=norm([x.n,x.cod,x.desc,x.material,NOM[x.c],(x.colores||[]).map(function(c){return c[0]}).join(' ')].join(' '));return deFil(x)&&(!t||x.stock[t]>0)&&w.every(function(p){return h.indexOf(p)>-1})});
if(o)xs.sort(o==='n'?function(a,b){return a.n.localeCompare(b.n,'es')}:function(a,b){return o==='a'?a.p-b.p:b.p-a.p});
var h=function(c){var r=xs.length%c;return xs.length>c&&r?c-r:0};
g.innerHTML=xs.length?xs.map(function(x){return cardHTML(x)}).join('')+(h(4)||h(3)||h(2)?'<div class="hu n4-'+h(4)+' n3-'+h(3)+' n2-'+h(2)+'" style="--n4:'+(h(4)||1)+';--n3:'+(h(3)||1)+';--n2:'+(h(2)||1)+'"><b>¿Dudas con tu talla?</b><a class="btn v" href="#tallas">Compárala</a></div>':''):
'<div class="nada">'+(vs.length?'<b>Ninguna prenda calza con eso</b><p>'+(w.length?'Buscaste «'+esc($f('fB').value.trim())+'»'+(t||fil!=='todo'?' con otros filtros puestos':'')+'. ':'')+'Prueba con otra palabra o quita los filtros.</p><button type="button" class="btn" data-limpia>Ver todo el catálogo</button>':'<b>Estamos renovando el catálogo</b><p>Escríbenos por WhatsApp y te contamos qué hay.</p>')+'</div>';
$f('cuantas').textContent=xs.length+(xs.length===1?' prenda':' prendas')+(t?' con talla '+t+' disponible':'');datosPrendas(vs);$f('nP').textContent=vs.length;
document.querySelectorAll('[data-precio]').forEach(function(e){var x=byId(e.dataset.precio);if(x)e.textContent=soles(x.p)});document.querySelectorAll('main [data-open]').forEach(function(e){if(!g.contains(e)&&!$f('nu').contains(e)&&!mzS.contains(e))e.hidden=!vis(byId(e.dataset.open))})}
$f('filters').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;fil=b.dataset.f;drawGrid();firme($f('filters').querySelector('[data-f="'+fil+'"]'))});
$f('fT').onchange=$f('fO').onchange=drawGrid;$f('fB').addEventListener('input',drawGrid);
g.addEventListener('click',function(e){if(e.target.closest('[data-limpia]')){limpia();drawGrid();firme($f('fB'))}});
document.addEventListener('click',function(e){var op=e.target.closest('[data-open]');if(op){e.preventDefault();openFx(op.dataset.open,op)}});

/* ===== ENCUENTRA TU TALLA ===== */
var qId=17,qT=null,qPor=false;
function qX(){return byId($f('qP').value)}
function pintaTallas(){var xs=P.filter(function(x){return vis(x)&&conMedidas(x)}),x;if(!xs.length){$f('tallas').hidden=true;return}$f('tallas').hidden=false;
x=xs.find(function(y){return y.id==qId})||xs[0];$f('qP').innerHTML=xs.map(function(y){return '<option value="'+esc(y.id)+'"'+(y===x?' selected':'')+'>'+esc(y.n)+'</option>'}).join('');
if(x.tallas.indexOf(qT)<0||!med(x,qT))qT=x.tallas.find(function(t){return t==='M'||t==='28'})||x.tallas[0];
var p=esPant(x);$f('qA').textContent=p?'Mide un pantalón tuyo, de lado a lado de la cintura':'Mide una prenda tuya, de axila a axila';$f('qC').placeholder=p?'38':'55';$f('qG').placeholder=p?'103':'70';
$f('qM').setAttribute('aria-label','Talla de '+minus(x.n));$f('qM').innerHTML=botones(x,qT,1);pintaT();compara()}
/* la letra gigante, los botones y los centímetros de la talla elegida */
function pintaT(){var x=qX(),m=med(x,qT)||[0,0,0],c=COL[x.tipo];$f('G').textContent=qT;$f('G').style.setProperty('--wd',anchoT(x,qT));
$f('qM').querySelectorAll('[data-t]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.t===qT)});
$f('qD').innerHTML=m.map(function(v,i){return '<span><b>'+cm(v)+'</b>de '+minus(c[i])+'</span>'}).join('')}
function lee(i){var r=i.value.trim();return !r?null:/^\d+([.,]\d+)?( ?cm)?$/i.test(r)?parseFloat(r.replace(',','.')):NaN}
/* compara el ancho (y el largo, si lo escribe) con cada talla, y dice por qué */
function compara(){var o=$f('qO'),x=qX(),p=esPant(x),a=lee($f('qC')),l=lee($f('qG')),ej=$f('qC').placeholder,k=p?'cintura':'ancho';
function fin(h){o.innerHTML=h;var hay=x.stock[qT]>0;$f('qGo').textContent=hay?'Agregar talla '+qT+' a la bolsa':'Avísame cuando llegue la '+qT}
if(a===null){fin('Te decimos qué talla '+(p?'de este pantalón':'de esta prenda')+' se parece más a la tuya.');return}
if(isNaN(a)||(l!==null&&isNaN(l))){fin('Escribe solo el número, por ejemplo '+ej+'.');return}
if(a<(p?20:25)||a>(p?80:95)){fin('Esa medida no parece correcta. '+(p?'La cintura estirada suele medir entre 28 y 60 cm.':'De axila a axila suele medir entre 40 y 75 cm.'));return}
if(l!==null&&(l<30||l>130)){fin('Ese largo no parece correcto. Mídelo de arriba a abajo, en centímetros.');return}
var ts=x.tallas.filter(function(t){return med(x,t)}),L=p?2:1,f=function(t){var m=med(x,t);return Math.abs(m[0]-a)+(l===null?0:Math.abs(m[L]-l)*.35)},best=ts.reduce(function(b,t){return f(t)<f(b)||(f(t)===f(b)&&med(x,t)[0]>med(x,b)[0])?t:b});
if(!qPor){qT=best;qPor=true;pintaT()}
var m=med(x,best),d=Math.round((m[0]-a)*10)/10,i=ts.indexOf(best),v=ts[d>0?i-1:i+1],dl=l===null?null:Math.round((m[L]-l)*10)/10,
h='<b>'+(Math.abs(d)>5?'Ninguna se parece mucho; la más cercana es la ':'Te recomendamos la ')+esc(best)+'.</b> Tiene '+(Math.abs(d)<.5?(p?'casi la misma cintura que el tuyo':'casi el mismo ancho que la tuya'):cm(Math.abs(d))+(d>0?' más':' menos')+' de '+k+' que '+(p?'el tuyo':'la tuya')+(Math.abs(d)>5?'':d>0?', un poco más '+(p?'suelto':'suelta'):', un poco más '+(p?'ceñido':'ceñida')));
if(dl!==null)h+=Math.abs(dl)<.5?' y el mismo largo':', y es '+cm(Math.abs(dl))+' más '+(dl>0?(p?'largo':'larga'):(p?'corto':'corta'));
if(v&&med(x,v)&&Math.abs(d)>=.5)h+='. La '+esc(v)+' mide '+cm(med(x,v)[0])+', se aleja más';
fin(h+'.'+(x.stock[best]>0?'':' Ahora está agotada.'))}
$f('qP').onchange=function(){qId=this.value;qT=null;qPor=false;pintaTallas()};
$f('qM').addEventListener('click',function(e){var b=e.target.closest('[data-t]');if(!b)return;qT=b.dataset.t;qPor=true;pintaT();compara();firme($f('qM').querySelector('[data-t="'+qT+'"]'))});
['qC','qG'].forEach(function(i){$f(i).addEventListener('input',function(){qPor=false;compara()})});
$f('qGo').onclick=function(){var x=qX();if(!(x.stock[qT]>0)){avisa(x,qT);return}if(this._e)return;var b=this;b._e=1;setTimeout(function(){b._e=0},900);addToCart(x,qT)};

/* ===== BOLSA: se guarda en este navegador (solo prendas, tallas y cantidades; nada de la persona) ===== */
var BOL='nativa-bolsa-v1';
function guardaBolsa(){try{localStorage.setItem(BOL,JSON.stringify(cart.map(function(c){return {id:c.id,n:c.n,cod:c.cod,p:c.p,t:c.t,q:c.q,l:c.l}})))}catch(e){}}
function traeBolsa(){try{var r=JSON.parse(localStorage.getItem(BOL));cart=(Array.isArray(r)?r:[]).filter(function(c){return c&&c.id&&typeof c.n==='string'&&c.p>0&&c.q>0&&c.t}).slice(0,60).map(function(c){return {id:c.id,n:c.n,cod:String(c.cod||''),p:+c.p,t:String(c.t),q:Math.min(20,Math.floor(c.q)||1),l:String(c.l||'')}}).reduce(function(a,c){var y=a.find(function(d){return d.id===c.id&&d.t===c.t});if(y)y.q=Math.min(20,y.q+c.q);else a.push(c);return a},[])}catch(e){cart=[]}}
function mete(x,t,letra){cartAviso='';var it=cart.find(function(c){return c.id===x.id&&c.t===t});
if(it){if(it.q<20)it.q++;else cartAviso='Para más de 20 unidades, escríbenos por WhatsApp.';if(letra)it.l=letra}else cart.push({id:x.id,n:x.n,cod:x.cod,p:x.p,t:t,q:1,l:letra||''})}
function addToCart(x,t,_,letra){mete(x,t,letra);render();aviso(x.n+', talla '+t+', está en tu bolsa',2200)}
function aviso(txt,ms){var to=$f('toast');to.textContent=txt;to.classList.add('on');clearTimeout(window._t);window._t=setTimeout(function(){to.classList.remove('on')},ms)}
function render(nog){if(!nog)guardaBolsa();$f('cartN').textContent=cart.reduce(function(a,c){return a+c.q},0);var n=cart.length,k=cuentas(cart),it=$f('items'),av=cartAviso?'<p class="ci-av" role="status">'+esc(cartAviso)+'</p>':'';
$f('df').hidden=$f('dg').hidden=!n;$f('tot').textContent=soles(k.tot);
$f('cta').innerHTML='<div><dt>Subtotal</dt><dd>'+soles(k.sub)+'</dd></div>'+k.d.map(function(d){return '<div><dt>Look «'+esc(d.n)+'»'+(d.v>1?' x '+d.v:'')+', 10 % menos</dt><dd>− '+soles(d.ah)+'</dd></div>'}).join('')+'<div><dt>Envío</dt><dd>Lo confirmamos por WhatsApp</dd></div>';
if(!n){it.innerHTML=av+'<div class="vac"><b>Tu bolsa está vacía</b>Combina dos prendas o elige una del catálogo.<br><button type="button" class="btn" data-ir="salida">Arma tu salida</button></div>';return}
it.innerHTML=av+cart.map(function(c,i){var n=esc(c.n),x=byId(c.id),o=x&&pct(x);var ts=x?x.tallas.filter(function(t){return x.stock[t]>0||t===c.t}):[c.t];
return '<div class="ci">'+(x?caja(x,'120px','','loading="lazy"'):'<span class="f"></span>')+'<div><b>'+n+'</b>'+(ts.length>1?'<label class="ta">Talla<select data-ta="'+i+'">'+ts.map(function(t){return '<option'+(t===c.t?' selected':'')+'>'+esc(t)+'</option>'}).join('')+'</select></label>':'<small>Talla '+esc(c.t)+'</small>')+(c.l||c.q>1?'<small>'+(c.l?'Letra '+esc(c.l)+'. ':'')+(c.q>1?soles(c.p)+' cada una':'')+'</small>':'')+'<div class="cn"><button type="button" data-i="'+i+'" data-d="-1" aria-label="Quitar uno: '+n+'">−</button><span aria-label="Cantidad">'+c.q+'</span><button type="button" data-i="'+i+'" data-d="1" aria-label="Agregar uno: '+n+'">+</button><button type="button" class="el" data-i="'+i+'" data-d="0" aria-label="Eliminar '+n+', talla '+esc(c.t)+'">Eliminar</button></div></div><span class="gr">'+(o?'<s><span class="sr">antes </span>'+soles(x.o*c.q)+'</s>':'')+soles(c.p*c.q)+'</span></div>'}).join('')}
/* cambiar la talla en la bolsa; si esa talla ya está, se suman las cantidades */
function cambiaTalla(i,t){var c=cart[i],x=c&&byId(c.id);if(!c||c.t===t||!x||!(x.stock[t]>0)){render();return}
var y=cart.find(function(d){return d!==c&&d.id===c.id&&d.t===t});cartAviso='';
if(y){var s=y.q+c.q;if(s>20){cartAviso='Juntas pasan de 20 unidades de la talla '+t+'. Baja la cantidad o escríbenos por WhatsApp.';render();return}
y.q=s;y.l=y.l||c.l;cart.splice(i,1);cartAviso='Juntamos las dos: ahora llevas '+s+' en talla '+t+'.'}else c.t=t;
render();var n=cart.indexOf(y||c),f=$f('items').querySelector('[data-ta="'+n+'"]');if(f)f.focus()}
$f('items').addEventListener('change',function(e){if(e.target.dataset.ta)cambiaTalla(+e.target.dataset.ta,e.target.value)});
/* si la hoja cambió: precio nuevo en la bolsa y fuera lo que ya no está disponible */
function syncCart(){if(!cart.length)return;var fuera=[],cambio=[];
cart=cart.filter(function(c){var x=byId(c.id);
if(!vis(x)||!(x.stock[c.t]>0)){fuera.push(c.n+' (talla '+c.t+')');return false}
if(x.p!==c.p&&cambio.indexOf(x.n)<0)cambio.push(x.n);c.p=x.p;c.n=x.n;c.cod=x.cod;return true});
cartAviso=[fuera.length?'Ya no está disponible: '+fuera.join(', ')+'. Lo quitamos de tu bolsa.':'',cambio.length?'Actualizamos el precio de: '+cambio.join(', ')+'.':''].join(' ').trim();
render();if(cartAviso)aviso(cartAviso,4500)}
$f('items').addEventListener('click',function(e){var v=e.target.closest('[data-ir]');if(v){openCart(false);if(!fx.hidden)closeFx(false);setTimeout(function(){$f(v.dataset.ir).scrollIntoView()},80);return}
var b=e.target.closest('button[data-i]');if(!b)return;cartAviso='';var i=+b.dataset.i,d=+b.dataset.d,c=cart[i];if(!d)c.q=0;else if(d>0&&c.q>=20)cartAviso='Para más de 20 unidades, escríbenos por WhatsApp.';else c.q+=d;if(c.q<1)cart.splice(i,1);render();var n=$f('items').querySelector('[data-i="'+Math.min(i,cart.length-1)+'"][data-d="'+d+'"]');(n||$f('close')).focus()});
addEventListener('storage',function(e){if(e.key===BOL){traeBolsa();render(1)}});
$f('acepto').addEventListener('change',function(){this.setCustomValidity('')});
function ciudad(){$f('ciuL').hidden=$f('ent').value!=='agencia'}$f('ent').onchange=ciudad;ciudad();
$f('ciu').addEventListener('input',function(){this.setCustomValidity('')});
var dr=$f('drawer'),ov=$f('ov'),drDe=null;
function lock(){document.body.classList.toggle('lock',dr.classList.contains('on')||!$f('fx').hidden&&$f('fx').classList.contains('on')||$f('burger').getAttribute('aria-expanded')==='true')}
function openCart(v){if(v){$f('toast').classList.remove('on');drDe=document.activeElement}dr.classList.toggle('on',v);ov.classList.toggle('on',v);lock();if(v)setTimeout(function(){$f('close').focus()},60);else{firme(drDe&&drDe.isConnected?drDe:$f('cartBtn'));mzS.querySelectorAll('[data-mz]').forEach(function(b){b._e=0})}}
$f('cartBtn').onclick=function(){openCart(true)};$f('close').onclick=ov.onclick=function(){openCart(false)};
function atrapa(e,caja){var f=[].slice.call(caja.querySelectorAll('button:not([disabled]),[href],input,select,[tabindex="0"]')).filter(function(el){return el.offsetParent!==null});if(!f.length)return;var a=f[0],z=f[f.length-1];
if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}
document.addEventListener('keydown',function(e){if(!dr.classList.contains('on'))return;if(e.key==='Escape'){e.stopImmediatePropagation();openCart(false)}if(e.key==='Tab')atrapa(e,dr)});
$f('send').onclick=function(){if(!cart.length)return;
/* último control: si un precio o una talla cambió, se avisa antes de abrir WhatsApp */
var antes=JSON.stringify(cart);syncCart();if(JSON.stringify(cart)!==antes){$f('items').parentNode.scrollTop=0;return}
var c=$f('ciu'),en=$f('ent').value,ciu=c.value.replace(/\s+/g,' ').trim();if(en==='agencia'){c.setCustomValidity(ciu?'':'Escribe a qué ciudad lo enviamos');if(!c.reportValidity())return}
var ok=$f('acepto');ok.setCustomValidity(ok.checked?'':'Marca esta casilla para enviar tu pedido');if(!ok.reportValidity())return;
var nom=$f('nom').value.replace(/\s+/g,' ').trim();
abreWA(mensaje('Hola Nativa, quiero hacer este pedido:',cart,'*Entrega:* '+(en==='agencia'?'envío por agencia':en)+'\n*Ciudad:* '+(en==='agencia'?ciu:'Huánuco')+(nom?'\n*Nombre:* '+nom:'')+'\n\nAcepté la política de privacidad.'))};

/* ===== FICHA ===== */
var fx=$f('fx'),fxBox=$f('fxBox'),fxS=$f('fxS'),fxD=$f('fxD'),fxI=$f('fxI'),fxAdd=$f('fxAdd'),fxWa=$f('fxWa'),cur=null,curT=null,fxFrom=null,fxHist=false;
function vistas(x){var r=[],f1=x.fotos[1];if(!corte(x))return x.fotos.map(function(f){return ['de',f.v,imgTag(f,900,'alt="'+esc(x.n)+'"',x.n)]});
var sz='(max-width:760px) 100vw,60vw';r.push([esPant(x)?'pa':'ce','Puesta',puesta(x,sz,x.n+', puesta')]);if(x.id!==5)r.push(['en1','Cuerpo entero',puesta(x,'(max-width:760px) 60vw,30vw',x.n+', de cuerpo entero','loading="lazy"')]);
if(cuelga(x))r.push(['ga','En gancho','<img class="cu" src="'+esc(srcG(x,1))+'" alt="'+esc(x.n)+' en su gancho" loading="lazy">']);else if(f1)r.push(['de',f1.v.split(' ')[0]==='Detalle'?'De cerca':f1.v,imgTag(f1,900,'loading="lazy" alt="'+esc(x.n)+': '+esc(minus(f1.v))+'"',x.n)]);return r}
function fillFx(x){cur=x;curT=null;$f('fxN').textContent=x.n;
$f('fxP').innerHTML='<span class="gr">'+soles(x.p)+'</span>'+(pct(x)?' <s><span class="sr">antes </span>'+soles(x.o)+'</s> <em>Ahorras '+soles(x.o-x.p)+'</em>':'');$f('fxG').style.cssText=fondo(x);$f('fxDe').textContent=x.desc||'';
var v=vistas(x);fxS.innerHTML=v.map(function(f){return '<div class="sl '+f[0]+'">'+f[2]+'</div>'}).join('');fxD.innerHTML=v.length>1?v.map(function(f,i){return '<button type="button" data-i="'+i+'" aria-current="'+!i+'">'+esc(f[1])+'</button>'}).join(''):'';fxS.scrollLeft=0;
$f('fxT').className='';$f('fxT').innerHTML=tabla(x,curT);
var det=[['Color',(x.colores||[]).map(function(c){return c[0]}).join(', ')],['Material',x.material],['Calce',x.calce],['Cuidado',x.cuidado],['Modelo',x.modelo],['Entrega','En Huánuco el mismo día, desde S/ 5. A otras ciudades por Shalom u Olva; te decimos el costo antes de que pagues.'],['Cambios','7 días, con la etiqueta puesta.'],['Código',x.cod]].filter(function(r){return r[1]&&r[1]!=='Único'});
$f('fxDet').innerHTML=det.map(function(r){return '<div><dt>'+r[0]+'</dt><dd>'+esc(r[1])+'</dd></div>'}).join('');
var lk=(x.look||[]).map(byId).filter(vis),fl=$f('fxL');fl.parentNode.hidden=!lk.length;
fl.innerHTML=lk.map(function(y){return '<button type="button" class="p" data-look="'+esc(y.id)+'">'+caja(y,'240px','')+'<span class="d">'+esc(y.n)+'<span class="gr">'+soles(y.p)+'</span></span></button>'}).join('');
estado();fxI.scrollTop=0;fxBox.scrollTop=0}
function estado(){var x=cur,st=$f('fxSt'),out=!total(x);$f('fxT').querySelectorAll('[data-t]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.t===curT)});
st.className='st';st.textContent=out?'Agotada en todas las tallas. Te avisamos cuando llegue.':curT?'Hay stock en talla '+curT+'.':'Elige tu talla.';
fxAdd.hidden=out;fxAdd.textContent='Agregar a la bolsa';fxWa.textContent=out?'Avísame por WhatsApp':'Pedir por WhatsApp'}
function faltaT(){if(curT)return false;var s=$f('fxSt'),b=$f('fxT').querySelector('button:not(:disabled)');$f('fxT').className='falta';s.className='st mal';s.textContent='Falta tu talla: tócala en la lista.';if(b){b.focus({preventScroll:true});b.scrollIntoView({block:'center',behavior:reduceM()?'auto':'smooth'})}return true}
fxS.addEventListener('scroll',function(){requestAnimationFrame(function(){var i=Math.round(fxS.scrollLeft/(fxS.clientWidth||1));fxD.querySelectorAll('button').forEach(function(b,j){b.setAttribute('aria-current',j===i)})})},{passive:true});
function goSlide(i){fxS.scrollTo({left:i*fxS.clientWidth,behavior:reduceM()?'instant':'smooth'})}
fxD.addEventListener('click',function(e){var b=e.target.closest('button');if(b)goSlide(+b.dataset.i)});
$f('fxT').addEventListener('click',function(e){var b=e.target.closest('[data-t]');if(!b||b.disabled)return;curT=b.dataset.t;$f('fxT').className='';estado()});
fxAdd.onclick=function(){if(faltaT()||!vis(cur)||!(cur.stock[curT]>0)||fxAdd._e)return;fxAdd._e=1;addToCart(cur,curT);fxAdd.textContent='Está en tu bolsa';setTimeout(function(){fxAdd._e=0;estado()},1200)};
fxWa.onclick=function(){if(!total(cur)){avisa(cur);return}if(!faltaT())directo([linea(cur,curT)])};
$f('fxL').addEventListener('click',function(e){var b=e.target.closest('[data-look]');if(!b)return;fillFx(byId(b.dataset.look));$f('fxX').focus()});
function openFx(id,from){var x=byId(id);if(!vis(x))return;fillFx(x);
if(fx.hidden){fxFrom=from||document.activeElement;fx.hidden=false;fxS.scrollLeft=0;fxI.scrollTop=fxBox.scrollTop=0;requestAnimationFrame(function(){fx.classList.add('on');lock()});
history.pushState({fx:1},'');fxHist=true;setTimeout(function(){$f('fxX').focus()},60)}}
function closeFx(fromPop){if(fx.hidden)return;fx.classList.remove('on');lock();
setTimeout(function(){if(!fx.classList.contains('on'))fx.hidden=true},200);
if(!fromPop&&fxHist){fxHist=false;history.back()}fxHist=fromPop?false:fxHist;firme(fxFrom)}
$f('fxX').onclick=function(){closeFx(false)};
addEventListener('popstate',function(){if(!fx.hidden){fxHist=false;closeFx(true)}});
document.addEventListener('keydown',function(e){if(fx.hidden||dr.classList.contains('on'))return;
if(e.key==='Escape'){closeFx(false);return}
var i=Math.round(fxS.scrollLeft/(fxS.clientWidth||1));if(e.target===fxS&&/^Arrow(Left|Right)$/.test(e.key)){e.preventDefault();goSlide(i+(e.key==='ArrowRight'?1:-1))}
if(e.key==='Tab')atrapa(e,fx)});

/* ===== MENÚ DE CELULAR ===== */
var bg=$f('burger'),mn=$f('mnav');
function menu(v){bg.setAttribute('aria-expanded',v);bg.setAttribute('aria-label',v?'Cerrar menú':'Abrir menú');lock();
if(v){mn.hidden=false;requestAnimationFrame(function(){if(bg.getAttribute('aria-expanded')==='true')mn.classList.add('on')});setTimeout(function(){if(!mn.hidden)mn.querySelector('a').focus()},60)}
else{mn.classList.remove('on');setTimeout(function(){if(bg.getAttribute('aria-expanded')!=='true')mn.hidden=true},220)}}
bg.onclick=function(){menu(bg.getAttribute('aria-expanded')!=='true')};
mn.addEventListener('click',function(e){if(e.target.closest('a'))menu(false)});
document.addEventListener('keydown',function(e){if(bg.getAttribute('aria-expanded')!=='true')return;if(e.key==='Escape'){menu(false);bg.focus()}
if(e.key==='Tab'){var f=[].slice.call(mn.querySelectorAll('a'));if(!e.shiftKey&&document.activeElement===f[f.length-1]){e.preventDefault();bg.focus()}else if(e.shiftKey&&document.activeElement===bg){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&document.activeElement===bg){e.preventDefault();f[0].focus()}}});
addEventListener('resize',function(){if(innerWidth>1050&&bg.getAttribute('aria-expanded')==='true')menu(false)});
document.addEventListener('click',function(e){if(e.target.closest('[data-lr]'))$f('lr').showModal()});

/* la barra se vuelve marfil apenas empiezas a bajar, para que nada pase por detrás de sus letras */
new IntersectionObserver(function(e){$f('barra').classList.toggle('sol',!e[0].isIntersecting)}).observe(document.querySelector('.demo'));

/* se pinta por partes para no frenar la foto de portada en celulares lentos */
var PASOS=[drawNuevo,drawCole,function(){mzLooks();mzArma()},pintaTallas,drawGrid];
function porPartes(i){if(i<PASOS.length){PASOS[i]();setTimeout(porPartes,0,i+1);return}
if(location.hash.length>1){var h=document.getElementById(location.hash.slice(1));if(h&&scrollY<innerHeight)h.scrollIntoView()}cargarHoja()}
traeBolsa();render(1);

/* ===== leer la hoja de Google Sheets y cambiar el catálogo sin que se note ===== */
var ultimaCarga=0;
function firma(x){return [x.id,x.n,x.p,x.o,x.c,x.tag,x.hidden,x.tallas.join(),x.tallas.map(function(t){return x.stock[t]}).join(),x.fotos[0].id,x.lks,x.fg,x.fp].join('|')}
function aplicar(rows){var antes=P.map(firma).join('~'),nuevo=armar(rows);
if(nuevo.map(firma).join('~')!==antes){P=nuevo;PASOS.forEach(function(f){f()});
if(!fx.hidden&&cur){var y=byId(cur.id),t=curT;if(!vis(y))closeFx(false);else{fillFx(y);if(t&&y.stock[t]>0){curT=t;estado()}}}}
syncCart()}
function hojaDice(t){$f('hojaE').textContent=t}
function cargarHoja(){ultimaCarga=Date.now();hojaDice('Comprobando precios y tallas…');
var ctl=window.AbortController?new AbortController():null,tm=setTimeout(function(){if(ctl)ctl.abort()},8000);
fetch(csvPrueba||SHEET,{cache:'no-store',signal:ctl?ctl.signal:undefined}).then(function(r){if(!r.ok)throw Error('respuesta '+r.status);return r.text()}).then(function(t){
clearTimeout(tm);var rows=leerHoja(t);if(!rows)throw Error('la hoja no tiene filas válidas');
try{localStorage.setItem(CACHE,JSON.stringify({t:Date.now(),rows:rows}))}catch(e){}
aplicar(rows);hojaDice('')}).catch(function(e){clearTimeout(tm);hojaDice('No pudimos actualizar el catálogo. Ves el último guardado: por WhatsApp te confirmamos precio y stock.');syncCart();console.warn('Catálogo: no se pudo leer la hoja ('+(e&&e.message)+'). Se muestra el último catálogo guardado.')})}
setTimeout(porPartes,0,0);
document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible'&&Date.now()-ultimaCarga>3e5)cargarHoja()});

/* ===== EN VIVO (opcional) =====
   VIVO: enlace CSV de la pestaña "en_vivo" de la hoja. Vacío = la tienda no usa lives y no se pide nada.
   Mientras en_vivo diga "no", esto es solo una lectura de pocos bytes después de cargar la página.
   Cuando diga "si", recién se descarga la pieza /envivo/envivo.js. */
var VIVO='';
var vivoUrl=(location.search.match(/[?&]vivo=([\w\-\/]+\.csv)(?:&|$)/)||[])[1]||VIVO,vivoMod=null;
function miraVivo(){if(document.visibilityState!=='visible'||vivoMod)return;
fetch(vivoUrl,{cache:'no-store'}).then(function(r){if(!r.ok)throw Error(r.status);return r.text()}).then(function(t){
if(vivoMod||!/^\s*"?en_vivo"?\s*[,;]\s*"?\s*(s[ií]|x|1|true|verdadero)\s*"?\s*$/im.test(t))return;
vivoMod=1;var s=document.createElement('script');s.src='/envivo/envivo.js';s.onload=function(){EnVivo.montar({datos:vivoUrl,texto:t,despues:$f('portada'),menus:[document.querySelector('header nav'),mn],insignia:document.querySelector('.acts'),
prenda:function(cod){var b=baseDe(idKey(cod)),x=P.find(function(y){return y.cod===idKey(cod)||(b&&y.id===b.id)});return vis(x)?{n:x.n,precio:soles(x.p),foto:cuelga(x)?srcG(x):foto(x.fotos[0],440),grande:cuelga(x)?srcG(x,1):foto(x.fotos[0],900),recorte:cuelga(x)&&!x.fg,tallas:x.tallas.map(function(t){return {t:t,hay:x.stock[t]>0}}),ref:x}:null},
agregar:function(p,t,letra){addToCart(p.ref,t,'',letra)},ver:function(){openCart(true)}})};s.onerror=function(){vivoMod=null};document.head.appendChild(s)}).catch(function(e){console.warn('En vivo: no se pudo leer la pestaña ('+e.message+').')})}
if(vivoUrl)(function(){var ya=false;function va(){if(ya)return;ya=true;miraVivo();setInterval(miraVivo,60000);document.addEventListener('visibilitychange',miraVivo)}
/* espera a que la página termine de cargar, pero no más de 4 segundos si el internet es lento */
addEventListener('load',function(){setTimeout(va,300)});setTimeout(va,4000)})();
