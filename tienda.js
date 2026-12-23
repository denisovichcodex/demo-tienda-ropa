"use strict";
/* =====================================================================
   LISTA DE PRENDAS: todos los datos de cada prenda están aquí.
   Para un cliente real basta con editar esta lista.
   - cod: código de la prenda.  p: precio.  o: precio anterior (si tiene descuento).
   - c: categoría del filtro (mujer, hombre, basicos, oferta).
   - colores: [nombre, color en hexadecimal].
   - fotos: id de la foto en Unsplash o una dirección completa (https://...).
     v = qué muestra la foto. zoom = [x, y] recorta un detalle de esa foto.
   - vieja: foto principal que ya se cambió. Si la hoja todavía la tiene, se usan las fotos de esta lista.
   - tipo: 'sup' (polos, blusas, casacas, chompas: pecho, largo, manga)
           'pant' (pantalones: cintura, cadera, largo).
   - medidas: centímetros por talla, en el orden de la guía.
   - stock: unidades por talla (0 = agotada).
   - look: ids de 2 prendas que combinan.
   OJO: nombre, precio, precio anterior, categoría, tallas, tallas agotadas, foto principal,
   disponible, etiqueta y orden los manda la hoja de Google Sheets (ver "CATÁLOGO DESDE GOOGLE SHEETS").
   Lo de aquí se usa solo si la hoja no carga y nunca cargó en ese navegador.
   ===================================================================== */
var GUIA={sup:['Pecho','Largo','Manga'],pant:['Cintura','Cadera','Largo']};
var P=[
{id:1,cod:'NAT-001',n:'Polera verde neón',c:'mujer',p:95,tag:'Nuevo',
 colores:[['Verde neón','#C5DC3A'],['Arena','#D6CDBF']],
 fotos:[{id:'1547069553-12f23c839aaa',v:'Frente'},{id:'1547069553-12f23c839aaa',v:'Detalle',zoom:[.42,.7]}],
 tipo:'sup',tallas:['S','M','L','XL'],medidas:{S:[108,64,56],M:[114,66,57],L:[120,68,58],XL:[126,70,59]},stock:{S:3,M:2,L:5,XL:0},
 modelo:'La modelo mide 1.65 m y usa talla M',
 desc:'Polera oversize de frisa gruesa, con cuello redondo y puños elásticos. Abriga en las mañanas frías sin pesar.',
 material:'80 % algodón, 20 % poliéster (frisa)',calce:'Oversize',cuidado:'Lavar al revés en agua fría. No usar secadora.',
 look:[12,3]},
{id:2,cod:'NAT-002',n:'Casaca negra urbana',c:'hombre',p:149,
 colores:[['Negro','#1C1917']],
 fotos:[{id:'1586231912972-d0970f9ce787',v:'Frente'},{id:'1586231912972-d0970f9ce787',v:'Detalle',zoom:[.5,.55]}],
 tipo:'sup',tallas:['S','M','L','XL'],medidas:{S:[104,68,63],M:[110,70,64],L:[116,72,65],XL:[122,74,66]},stock:{S:0,M:2,L:4,XL:1},
 modelo:'El modelo mide 1.75 m y usa talla M',
 desc:'Casaca tipo bomber con cierre, bolsillos laterales y forro de franela por dentro. Repele la garúa.',
 material:'100 % poliéster por fuera, forro de franela',calce:'Regular',cuidado:'Lavar a mano en agua fría. No usar secadora ni lejía.',
 look:[3,14]},
{id:3,cod:'NAT-003',n:'Polo básico blanco',c:'basicos',p:35,
 colores:[['Blanco','#FFFFFF'],['Negro','#1C1917'],['Gris','#9CA3AF']],
 fotos:[{id:'looks/nat-003-modelo.webp',v:'Puesto'},{id:'looks/nat-003-gancho.webp',v:'En gancho'}],vieja:'1467043237213-65f2da53396f',
 tipo:'sup',tallas:['S','M','L','XL'],medidas:{S:[94,68,19],M:[100,70,20],L:[106,72,21],XL:[112,74,22]},stock:{S:6,M:3,L:8,XL:2},
 modelo:'El modelo mide 1.75 m y usa talla M',
 desc:'El polo que combina con todo: cuello redondo reforzado y tela suave que no se transparenta.',
 material:'100 % algodón peinado',calce:'Regular',cuidado:'Lavar en máquina con agua fría. Planchar al revés.',
 look:[2,12]},
{id:4,cod:'NAT-004',n:'Conjunto urbano',c:'mujer',p:129,o:159,tag:'-20%',sale:1,
 colores:[['Negro','#1C1917'],['Gris claro','#E7E5E4']],
 fotos:[{id:'1761167474127-1c6e596ecea6',v:'Frente'},{id:'1761167474127-1c6e596ecea6',v:'Detalle',zoom:[.5,.42]}],
 tipo:'sup',tallas:['S','M','L','XL'],medidas:{S:[110,62,55],M:[116,64,56],L:[122,66,57],XL:[128,68,58]},stock:{S:2,M:4,L:3,XL:0},
 modelo:'La modelo mide 1.65 m y usa talla S',
 desc:'Polera con capucha y jean rasgado en un solo pedido. Las medidas de la guía son de la polera.',
 material:'Polera: 80 % algodón, 20 % poliéster. Jean: 98 % algodón, 2 % elastano',calce:'Oversize',cuidado:'Lavar por separado en agua fría. No usar secadora.',
 look:[3,15]},
{id:5,cod:'NAT-005',n:'Camisa blanca clásica',c:'hombre',p:69,
 colores:[['Blanco','#FFFFFF'],['Celeste','#BFDBFE']],
 fotos:[{id:'1612541122840-bf7071c968a2',v:'Puesta'},{id:'1612541122840-bf7071c968a2',v:'Detalle',zoom:[.5,.3]}],
 tipo:'sup',tallas:['S','M','L','XL'],medidas:{S:[100,72,62],M:[106,74,63],L:[112,76,64],XL:[118,78,65]},stock:{S:4,M:5,L:2,XL:3},
 modelo:'',
 desc:'Camisa de manga larga con cuello clásico y botones nacarados. Va igual con jean o con terno.',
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
 colores:[['Mostaza','#F59E0B'],['Rojo','#DC2626'],['Azul','#2563EB']],
 fotos:[{id:'looks/nat-007-modelo.webp',v:'Puesta'},{id:'looks/nat-007-gancho.webp',v:'En gancho'}],vieja:'1636378182489-7ae32027df88',
 tipo:'sup',tallas:['S','M','L','XL'],medidas:{S:[100,62,58],M:[106,64,59],L:[112,66,60],XL:[118,68,61]},stock:{S:1,M:0,L:0,XL:0},
 modelo:'La modelo mide 1.65 m y usa talla S',
 desc:'Chompa tejida de punto grueso, ideal para las noches frías. Últimas unidades de la temporada.',
 material:'70 % acrílico, 30 % lana',calce:'Regular',cuidado:'Lavar a mano en agua fría. Secar estirada en horizontal.',
 look:[12,16]},
{id:8,cod:'NAT-008',n:'Casaca roja con gorro',c:'hombre',p:139,tag:'Nuevo',
 colores:[['Rojo','#B91C1C']],
 fotos:[{id:'looks/nat-008-modelo.webp',v:'Puesta'},{id:'looks/nat-008-gancho.webp',v:'En gancho'}],vieja:'1762743412345-a31d94cd5a88',
 tipo:'sup',tallas:['S','M','L','XL'],medidas:{S:[108,68,64],M:[114,70,65],L:[120,72,66],XL:[126,74,67]},stock:{S:2,M:3,L:1,XL:2},
 modelo:'El modelo mide 1.75 m y usa talla M',
 desc:'Casaca acolchada con capucha, cierre doble y puños ajustables. Liviana pero abrigadora.',
 material:'100 % nailon por fuera, relleno de poliéster',calce:'Regular',cuidado:'Lavar a mano en agua fría. No planchar.',
 look:[14,3]},
{id:9,cod:'NAT-009',n:'Blusa estampada',c:'mujer',p:59,
 colores:[['Negro con flores','#1C1917'],['Crema','#F5E1D3']],
 fotos:[{id:'1763719161785-b6716eb6362b',v:'Frente'},{id:'1763719161785-b6716eb6362b',v:'Detalle del estampado',zoom:[.5,.75]}],
 tipo:'sup',tallas:['S','M','L','XL'],medidas:{S:[92,60,42],M:[96,62,43],L:[100,64,44],XL:[106,66,45]},stock:{S:4,M:3,L:2,XL:0},
 modelo:'La modelo mide 1.65 m y usa talla S',
 desc:'Blusa fluida de manga 3/4 con estampado floral. Fresca para el día y elegante para salir.',
 material:'100 % viscosa',calce:'Regular',cuidado:'Lavar a mano sin retorcer. Planchar con la plancha tibia.',
 look:[13,12]},
{id:10,cod:'NAT-010',n:'Pack casual',c:'oferta',p:99,o:139,tag:'-29%',sale:1,
 colores:[['Terracota','#9A3412'],['Gris','#9CA3AF']],
 fotos:[{id:'looks/nat-010-modelo.webp',v:'Puesto'},{id:'looks/nat-010-prendas.webp',v:'Las 2 prendas'}],vieja:'1556905055-8f358a7a47b2',
 tipo:'sup',tallas:['S','M','L','XL'],medidas:{S:[104,62,57],M:[110,64,58],L:[116,66,59],XL:[122,68,60]},stock:{S:3,M:2,L:2,XL:1},
 modelo:'',
 desc:'Chompa de cuello alto y jean celeste corte recto en un pack con precio especial. Las medidas de la guía son de la chompa.',
 material:'Chompa: 100 % acrílico. Jean: 98 % algodón, 2 % elastano',calce:'Regular',cuidado:'Lavar por separado en agua fría. Secar a la sombra.',
 look:[3,6]},
{id:11,cod:'NAT-011',n:'Camisa celeste',c:'hombre',p:65,
 colores:[['Celeste','#B5D0F2']],
 fotos:[{id:'looks/nat-011-modelo.webp',v:'Puesta'},{id:'looks/nat-011-gancho.webp',v:'En gancho'}],vieja:'1532453288672-3a27e9be9efd',
 tipo:'sup',tallas:['S','M','L','XL'],medidas:{S:[102,72,62],M:[108,74,63],L:[114,76,64],XL:[120,78,65]},stock:{S:0,M:0,L:0,XL:0},
 modelo:'El modelo mide 1.75 m y usa talla M',
 desc:'Camisa de manga larga, celeste, con cuello clásico y botones blancos.',
 material:'100 % algodón oxford',calce:'Regular',cuidado:'Lavar en máquina con agua fría. Planchar tibio.',
 look:[14,3]},
{id:12,cod:'NAT-012',n:'Jean wide leg celeste',c:'mujer',p:119,tag:'Nuevo',
 colores:[['Celeste','#A9C1DA']],
 fotos:[{id:'looks/nat-012-modelo.webp',v:'Puesto'},{id:'looks/nat-012-gancho.webp',v:'En gancho'}],vieja:'1683126257977-5142e52acc7e',
 tipo:'pant',tallas:['26','28','30','32'],medidas:{'26':[66,92,104],'28':[71,97,105],'30':[76,102,106],'32':[81,107,107]},stock:{'26':2,'28':4,'30':3,'32':1},
 modelo:'',
 desc:'Jean de tiro alto y pierna ancha, con lavado claro y sin roturas. Alarga la figura.',
 material:'98 % algodón, 2 % elastano',calce:'Regular',cuidado:'Lavar al revés en agua fría. No usar secadora.',
 look:[1,9]},
{id:13,cod:'NAT-013',n:'Pantalón palazzo verde',c:'mujer',p:89,
 colores:[['Verde oliva','#4D5B3A'],['Negro','#1C1917']],
 fotos:[{id:'1687825515654-23620796760c',v:'Frente'},{id:'1687825512118-5ee2ddded118',v:'Espalda'},{id:'1687825515654-23620796760c',v:'Detalle',zoom:[.5,.45]}],
 tipo:'pant',tallas:['S','M','L','XL'],medidas:{S:[64,96,102],M:[68,100,103],L:[72,104,104],XL:[78,110,105]},stock:{S:2,M:3,L:0,XL:2},
 modelo:'La modelo mide 1.65 m y usa talla S',
 desc:'Pantalón de pierna amplia con pretina elástica atrás. Fresco y muy cómodo.',
 material:'55 % lino, 45 % algodón',calce:'Regular',cuidado:'Lavar a mano en agua fría. Planchar con vapor.',
 look:[9,6]},
{id:14,cod:'NAT-014',n:'Pantalón cargo',c:'hombre',p:115,
 colores:[['Gris oscuro','#3F3F46'],['Verde militar','#5B6142']],
 fotos:[{id:'1548883354-7622d03aca27',v:'Puesto'},{id:'1548883354-7622d03aca27',v:'Bolsillo lateral',zoom:[.35,.45]}],
 tipo:'pant',tallas:['28','30','32','34'],medidas:{'28':[74,98,102],'30':[79,103,103],'32':[84,108,104],'34':[89,113,105]},stock:{'28':3,'30':2,'32':5,'34':1},
 modelo:'El modelo mide 1.75 m y usa talla 30',
 desc:'Pantalón con bolsillos laterales y basta con jareta para ajustarlo al tobillo.',
 material:'100 % algodón drill',calce:'Regular',cuidado:'Lavar en máquina con agua fría. Secar a la sombra.',
 look:[8,2]},
{id:15,cod:'NAT-015',n:'Jogger básico gris',c:'basicos',p:55,
 colores:[['Gris jaspe','#A8A29E'],['Negro','#1C1917']],
 fotos:[{id:'looks/nat-015-modelo.webp',v:'Puesto'},{id:'looks/nat-015-gancho.webp',v:'En gancho'}],vieja:'1602573991155-21f0143bb45c',
 tipo:'pant',tallas:['S','M','L','XL'],medidas:{S:[66,98,98],M:[70,102,99],L:[74,106,100],XL:[80,112,101]},stock:{S:4,M:2,L:3,XL:2},
 modelo:'',
 desc:'Jogger de frisa con pretina elástica, cordón y puños en la basta. Para la casa, el gym o la calle.',
 material:'80 % algodón, 20 % poliéster (frisa)',calce:'Slim',cuidado:'Lavar al revés en agua fría. No usar secadora.',
 look:[6,1]},
{id:16,cod:'NAT-016',n:'Chompa tejida marrón',c:'mujer',p:85,
 colores:[['Marrón','#8B4A3A'],['Crema','#EDE3D1']],
 fotos:[{id:'looks/nat-016-modelo.webp',v:'Puesta'},{id:'looks/nat-016-gancho.webp',v:'En gancho'}],vieja:'1773747310662-e7cc9e681226',
 tipo:'sup',tallas:['S','M','L','XL'],medidas:{S:[96,58,56],M:[100,60,57],L:[106,62,58],XL:[112,64,59]},stock:{S:2,M:3,L:2,XL:1},
 modelo:'La modelo mide 1.65 m y usa talla M',
 desc:'Chompa tejida a mano por artesanas de la región, con trenzas y punto grueso.',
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
   look: en qué look de "Elige con quién sales hoy" va la prenda (1, 2, 3 o 4). Si va en varios: "1 y 4".
   foto_gancho y foto_puesta (opcionales): fotos para que una prenda nueva cuelgue en el perchero.
   Lo demás (colores, otras fotos, ficha, guía de tallas, looks) sale de la lista P de arriba, unido por id (NAT-001 = prenda 1).
   Si la hoja no carga: último catálogo guardado en el navegador y, si no hay, la lista P. */
var SHEET='https://docs.google.com/spreadsheets/d/e/2PACX-1vRXjpkOKggMn6F6UtCkuyh0G_SAgSSXmV0-WrEFVqd-FBxr4XNPFACbz58j_RSLCPi0pl1DsbpsHqLH/pub?gid=493965349&single=true&output=csv';
var U='https://images.unsplash.com/photo-',cart=[],BASE=P,cartAviso='';
/* prueba local: ?csv=archivo.csv (solo archivos de esta misma página) */
var csvPrueba=(location.search.match(/[?&]csv=([\w\-\/]+\.csv)(?:&|$)/)||[])[1];
var CACHE='nativa-catalogo-v2'+(csvPrueba?'-prueba':'');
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
/* foto: id de Unsplash, link normal de imagen o link compartido de Google Drive */
function normFoto(s){s=String(s||'').trim();if(!s)return '';
var m=s.match(/(?:drive|docs)\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:.*&)?id=|thumbnail\?(?:.*&)?id=)([\w-]{20,})/)||s.match(/googleusercontent\.com\/d\/([\w-]{20,})/);
if(m)return 'drive:'+m[1];
s=s.replace(/^https?:\/\/nativa-demo\.vercel\.app\//i,''); /* fotos guardadas en esta misma página */
m=s.match(/^https?:\/\/images\.unsplash\.com\/photo-([\w-]+)/i);if(m)return m[1];
if(/^https?:\/\/\S+$/i.test(s)||/^[\w-]+$/.test(s)||/^[\w\-\/]+\.(jpe?g|png|webp|avif|gif)$/i.test(s))return s;
return ''}
function foto(f,w){var s=f&&f.id||'';if(!s)return '';
if(s.indexOf('drive:')===0)return 'https://lh3.googleusercontent.com/d/'+s.slice(6)+'=w'+w;
if(/^looks\/[\w-]+\.webp$/.test(s))return '/'+(w<=440?s.replace('.webp','-s.webp'):s);
if(/^https?:/.test(s)||/[.\/]/.test(s))return s;
return U+s+'?w='+w+(f.zoom?'&h='+Math.round(w*4/3)+'&fit=crop&crop=focalpoint&fp-x='+f.zoom[0]+'&fp-y='+f.zoom[1]+'&fp-z=2.4':'')+'&q=62&auto=format'}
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
var x=b?Object.assign({},b):{id:r.id,cod:r.id,colores:[['Único','#D6CDBF']],look:[],nueva:1};
x.fg=r.fg||'';x.fp=r.fp||'';x.n=r.n;x.p=r.p;x.o=r.o;x.c=r.c;x.tag=r.e;x.tallas=r.t;x.stock={};x.hidden=!r.d;x.lks=r.lk||(b&&LKBASE[b.id])||[];
r.t.forEach(function(t){x.stock[t]=r.a.indexOf(t)<0?1:0});
if(b){usados[b.id]=1;if(r.f&&r.f!==b.fotos[0].id&&r.f!==b.vieja)x.fotos=[{id:r.f,v:'Frente'}]}else x.fotos=[{id:r.f,v:'Frente'}];
lista.push(x)});
BASE.forEach(function(b){if(!usados[b.id])lista.push(Object.assign({},b,{hidden:true}))});
return lista}
/* datos de la web convertidos al mismo formato de la hoja */
var baseRows=BASE.map(function(b,i){return {id:b.cod,n:b.n,p:b.p,o:b.o||0,c:b.c,t:b.tallas,a:b.tallas.filter(function(t){return !(b.stock[t]>0)}),f:b.fotos[0].id,d:true,e:/%$/.test(b.tag||'')?'':b.tag||'',ord:i,i:i}});
function guardado(){try{var c=JSON.parse(localStorage.getItem(CACHE));if(c&&c.rows&&c.rows.length&&c.rows.every(function(r){return r.id&&r.n&&r.p>0&&r.t&&r.a}))return c.rows}catch(e){}return null}
P=armar(guardado()||baseRows);

function total(x){return x.tallas.reduce(function(a,t){return a+(x.stock[t]||0)},0)}
function firstSize(x){return x.tallas.find(function(t){return x.stock[t]>0})}
function priceHTML(x){return soles(x.p)+(pct(x)?' <s>'+soles(x.o)+'</s> <span class="save">Ahorras '+soles(x.o-x.p)+'</span>':'')}
/* abre WhatsApp una sola vez aunque toquen dos veces; si la app bloquea ventanas nuevas, lo abre en la misma */
var waFin=0;
function abreWA(msg){if(Date.now()<waFin)return;waFin=Date.now()+2500;
var u='https://wa.me/51900202072?text='+encodeURIComponent(msg),w=window.open(u,'_blank');
if(w)w.opener=null;else location.href=u}
/* datos para Google: un Product por prenda visible, con el precio y el stock de la hoja. Se rehace cuando la hoja cambia. */
function datosPrendas(vs){var W='https://nativa-demo.vercel.app/',CT={mujer:'Ropa de mujer',hombre:'Ropa de hombre',basicos:'Ropa básica',oferta:'Ofertas de ropa'},el=document.getElementById('ldPrendas');
if(!el){el=document.createElement('script');el.type='application/ld+json';el.id='ldPrendas';document.head.appendChild(el)}
el.textContent=JSON.stringify({'@context':'https://schema.org','@graph':vs.map(function(x){
var f=foto(x.fotos[0],1200),o={'@type':'Product','@id':W+'#'+x.cod,name:x.n,sku:x.cod,description:x.desc||x.n+' de Nativa, tienda de ropa en Huánuco con envíos a todo el Perú.',category:CT[x.c]||'Ropa',brand:{'@type':'Brand',name:'Nativa'},
offers:{'@type':'Offer',url:W+'#catalogo',price:x.p.toFixed(2),priceCurrency:'PEN',availability:'https://schema.org/'+(total(x)?'InStock':'OutOfStock'),itemCondition:'https://schema.org/NewCondition',seller:{'@id':W+'#tienda'}}};
if(f)o.image=new URL(f,W).href;if(x.material)o.material=x.material;
if(x.colores&&x.colores.length)o.color=x.colores.map(function(c){return c[0]}).join(', ');return o})}).replace(/</g,'\\u003c')}

/* ===== PERCHERO =====
   Prendas que cuelgan, en este orden. id: la prenda de la lista P. Su foto en gancho es /perchero/nat-0XX.webp.
   m: foto de una persona que la lleva puesta. lleva: ids de las prendas del catálogo que se ven en esa foto (sus ganchos quedan vacíos).
   Sin "m", la página muestra la prenda en su gancho y lo dice: no finge una foto puesta.
   Una prenda nueva también puede colgar desde la hoja, con las columnas foto_gancho y foto_puesta. */
var PER=[{id:7,m:'007',lleva:[7]},{id:8,m:'look2',lleva:[8,3,18]},{id:16,m:'016',lleva:[16]},{id:17,m:'look1',lleva:[17,12]},{id:12,m:'look1',lleva:[17,12]},{id:6,m:'look3',lleva:[6,18]},{id:3,m:'003',lleva:[3]},{id:18,m:'look3',lleva:[6,18]},{id:15,lleva:[]},{id:11,m:'011',lleva:[11]}];
/* ancho de cada recorte (alto 640 en gancho, 820 puesta) */
var AN={3:495,6:509,7:464,8:545,11:470,12:334,15:270,16:451,17:508,18:253},AP={'003':366,'007':368,'011':371,'016':368,look1:268,look2:256,look3:286,look4:273};
var GANCHO='<svg viewBox="0 0 150 72" fill="none" aria-hidden="true"><path d="M75 34V24c9-2 10-15 0-17-6-1-10 3-10 8" stroke="#7F8E92" stroke-width="3" stroke-linecap="round"/><path d="M75 32 12 62q-6 4 1 7h124q7-3 1-7z" fill="#D9A565"/><path d="M75 43 34 63h82z" fill="#DCE6E8"/></svg>';
function $f(id){return document.getElementById(id)}
function reduceM(){return matchMedia('(prefers-reduced-motion: reduce)').matches}
function cod3(id){return ('00'+id).slice(-3)}
function delPer(x){return PER.find(function(q){return q.id===x.id})}
function cuelga(x){return vis(x)&&(!!x.fg||!!delPer(x))}
/* foto en gancho; g = grande */
function srcG(x,g){return x.fg?foto({id:x.fg},g?900:440):'/perchero/nat-'+cod3(x.id)+(g?'-g':'')+'.webp'}
function minus(s){return s.charAt(0).toLowerCase()+s.slice(1)}
var sel=8,talla=null,lisP=$f('perchas');
function enPer(){var a=PER.map(function(q){return byId(q.id)}).filter(function(x){return x&&cuelga(x)});return a.concat(P.filter(function(x){return cuelga(x)&&!delPer(x)}))}
function llevaDe(x){var q=delPer(x);return q&&q.m&&!x.fp?q.lleva:x.fp?[x.id]:[]}
function pintaPerchas(){var xs=enPer();if(!xs.length){lisP.innerHTML='';return}if(!byId(sel)||!cuelga(byId(sel)))sel=(xs.find(total)||xs[0]).id;
var fuera=llevaDe(byId(sel)),h=xs.map(function(x,i){var on=x.id===sel&&fuera.length>0;return '<li'+(fuera.indexOf(x.id)>-1&&!on?' class="fuera"':'')+'><button type="button" data-p="'+esc(x.id)+'"'+(x.tipo==='pant'?' class="pant"':'')+' aria-pressed="'+on+'" "><img src="'+esc(srcG(x))+'" '+(x.fg?'class="recta" ':'width="'+AN[x.id]+'" height="640" ')+(i>4?'loading="lazy" ':'')+'alt="" draggable="false">'+(total(x)?'':'<span class="ago">Agotada</span>')+'<span class="sr">'+esc(x.n)+'</span><span class="vacio" aria-hidden="true">'+GANCHO+'La lleva puesta</span></button></li>'}).join('');
if(lisP.dataset.h!==h){var k=lisP.scrollLeft;if(lisP.innerHTML!==h)lisP.innerHTML=h;lisP.dataset.h=h;lisP.scrollLeft=k}flechas()}
/* al tocar solo cambian los estados, para que el gancho se vacíe con su transición */
function marcaPerchas(){var fuera=llevaDe(byId(sel));lisP.querySelectorAll('button').forEach(function(b){var id=b.dataset.p,on=id==sel&&fuera.length>0;b.setAttribute('aria-pressed',on);b.parentNode.classList.toggle('fuera',!on&&fuera.some(function(f){return f==id}))});lisP.dataset.h=''}
function pintaModelo(anima){var x=byId(sel),q=delPer(x),f=$f('modelo'),im=f.querySelector('img'),cap=f.querySelector('figcaption'),n=document.createElement('img');
f.className='modelo';cap.textContent='';
if(x.fp){n.src=foto({id:x.fp},800);n.alt='Modelo con '+minus(x.n)}
else if(q&&q.m){n.srcset='/perchero/puesta-'+q.m+'-s.webp 260w,/perchero/puesta-'+q.m+'.webp 400w';n.sizes='(max-width:700px) 130px,240px';n.src='/perchero/puesta-'+q.m+'.webp';n.width=AP[q.m];n.height=820;n.alt='Modelo con '+q.lleva.map(function(i){return minus(byId(i).n)}).join(', ');if(!/look/.test(q.m))f.classList.add('cerca')}
else{n.src=srcG(x,1);n.alt=x.n+' en su gancho';f.classList.add('colgada');cap.textContent='Así se ve en su gancho. Todavía no hay foto puesta.'}
if(im&&im.alt===n.alt&&!anima)return;
function cambia(){if(im)im.replaceWith(n);if(anima){f.classList.remove('entra');void f.offsetWidth;f.classList.add('entra')}}
if(anima&&n.decode)n.decode().then(cambia,cambia);else cambia()}
function botones(x,t){return x.tallas.map(function(s){var o=!(x.stock[s]>0);return '<button type="button" data-t="'+esc(s)+'" aria-pressed="'+(s===t&&!o)+'"'+(o?' disabled aria-label="Talla '+esc(s)+', agotada"':'')+'>'+esc(s)+'</button>'}).join('')}
function lookDe(x){var q=delPer(x);return q&&/look/.test(q.m||'')?PB.find(function(L){return 'look'+L.k===q.m}):null}
function pintaPide(){var x=byId(sel),ago=!total(x),L=lookDe(x);if(talla&&!(x.stock[talla]>0))talla=null;
$f('hN').textContent=x.n;$f('hP').textContent=soles(x.p);$f('hT').innerHTML=botones(x,talla);
$f('hC').innerHTML=ago?'Agotada. Te avisamos cuando llegue.':L?'<a href="#looks" data-ver="'+L.k+'">Ver el look completo</a>':'Elige tu talla y pídela.';
$f('hGo').innerHTML=ago?'Avísame':talla?'Pedir talla '+esc(talla):'Pedir<span class="d"> por WhatsApp</span>';if(byId(8))$f('eP').textContent=soles(byId(8).p);$f('pide').classList.remove('falta')}
function elige(id,anima){sel=id;qIni=0;talla=null;marcaPerchas();pintaModelo(anima);pintaPide();pintaQueda()}
lisP.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var x=byId(b.dataset.p);if(!x)return;elige(x.id,true)});
function flechas(){var m=lisP.scrollWidth-lisP.clientWidth;$f('pA').disabled=lisP.scrollLeft<6;$f('pS').disabled=lisP.scrollLeft>m-6}
function corre(d){lisP.scrollBy({left:d*lisP.clientWidth*.5,behavior:reduceM()?'auto':'smooth'})}
$f('pA').onclick=function(){corre(-1)};$f('pS').onclick=function(){corre(1)};
lisP.addEventListener('scroll',function(){requestAnimationFrame(flechas)},{passive:true});
$f('hT').addEventListener('click',function(e){var b=e.target.closest('button');if(!b||b.disabled)return;talla=b.dataset.t;qIni=0;pintaPide();pintaQueda();$f('hT').querySelector('[data-t="'+talla+'"]').focus({preventScroll:true})});
function pideUna(x,t,col){abreWA('Hola Nativa, quiero pedir esta prenda:\n• '+x.n+' ('+x.cod+')\n*Color:* '+(col||x.colores[0][0])+'\n*Talla:* '+t+'\n*Total:* '+soles(x.p)+'\n\n'+PIE)}
function avisa(x,col){abreWA('Hola Nativa, quiero que me avisen cuando llegue esta prenda:\n• '+x.n+' ('+x.cod+'), color '+(col||x.colores[0][0]).toLowerCase()+'\n\n'+PIE)}
var PIE='(Mensaje enviado desde la demo de nuByte)';
$f('hGo').onclick=function(){var x=byId(sel);if(!total(x)){avisa(x);return}
if(!talla){$f('pide').classList.add('falta');$f('hC').textContent='Falta tu talla: tócala aquí.';var b=$f('hT').querySelector('button:not(:disabled)');if(b)b.focus();return}pideUna(x,talla)};

/* ===== ENCUENTRA TU TALLA ===== */
/* qIni: prenda con la que empieza la sección, distinta de la casaca de la escena. Al elegir una prenda en el perchero, la sigue. */
var qT=null,qIni=16;
function cm(n){return String(Math.round(n*10)/10).replace('.',',')+' cm'}
function conMedidas(x){return cuelga(x)&&x.medidas&&x.tallas.some(function(t){return x.medidas[t]})}
function pintaQueda(){var xs=enPer().filter(conMedidas),x=qIni?xs.find(function(y){return y.id===qIni})||xs.find(function(y){return y.id!==sel}):byId(sel),s=$f('qP');if(!xs.length){$f('queda').hidden=true;return}
if(!x||!conMedidas(x))x=xs[0];
s.innerHTML=xs.map(function(y){return '<option value="'+esc(y.id)+'"'+(y===x?' selected':'')+'>'+esc(y.n)+'</option>'}).join('');
var ts=x.tallas.filter(function(t){return x.medidas[t]});if(talla&&x.id===sel&&ts.indexOf(talla)>-1)qT=talla;if(ts.indexOf(qT)<0)qT=ts.find(function(t){return t==='M'||t==='28'})||ts[0];
$f('qT').innerHTML=ts.map(function(t){return '<button type="button" data-t="'+esc(t)+'" aria-pressed="'+(t===qT)+'">'+esc(t)+'</button>'}).join('');
var m=x.medidas[qT],p=x.tipo==='pant',im=$f('rI'),u=srcG(x,1);if(im.getAttribute('src')!==u){im.src=u;im.alt=x.n;if(AN[x.id]&&!x.fg){im.width=AN[x.id];im.height=640}}
im.parentNode.className=p?'pant':'';$f('rA').textContent=cm(m[0]/2);$f('rL').textContent=cm(p?m[2]:m[1]);
$f('qM').innerHTML=(p?[['Cintura, contorno',m[0]],['Cadera, contorno',m[1]],['Largo',m[2]]]:[['Pecho, contorno',m[0]],['Largo',m[1]],['Manga',m[2]]]).map(function(r){return '<dt>'+r[0]+'</dt><dd>'+r[1]+' cm</dd>'}).join('');
$f('qL').textContent=p?'Mide un pantalón tuyo en la cintura, de lado a lado':'Mide una prenda tuya, de axila a axila';$f('qC').placeholder=p?'36':'55';
var hay=x.stock[qT]>0;$f('qGo').textContent=hay?'Pedir talla '+qT+' por WhatsApp':'Avísame cuando llegue la '+qT;compara()}
function qX(){return byId($f('qP').value)}
/* compara el ancho de una prenda del cliente con el ancho de cada talla (la mitad del contorno) */
function compara(){var o=$f('qO'),raw=$f('qC').value.trim(),v=/^\d+([.,]\d+)?( ?cm)?$/i.test(raw)?parseFloat(raw.replace(',','.')):NaN,x=qX(),p=x.tipo==='pant';
if(!raw){o.textContent='Ponla estirada sobre la mesa. Te decimos qué talla se le parece más.';return}
if(!(v>=(p?20:25)&&v<=(p?80:95))){o.textContent=isNaN(v)?'Escribe solo el número, por ejemplo '+$f('qC').placeholder+'.':'Esa medida no parece correcta. '+(p?'La cintura de un pantalón estirado':'De axila a axila')+' suele medir entre '+(p?'28 y 60':'40 y 75')+' cm.';return}
var ts=x.tallas.filter(function(t){return x.medidas[t]}),best=ts[0],a=function(t){return x.medidas[t][0]/2};ts.forEach(function(t){if(Math.abs(a(t)-v)<Math.abs(a(best)-v))best=t});
var d=Math.round((a(best)-v)*10)/10,lejos=Math.abs(d)>5,dif=Math.abs(d)<.5?'tiene casi el mismo ancho que la tuya':'tiene '+cm(Math.abs(d))+(d>0?' más':' menos')+' de ancho que la tuya';
o.innerHTML=(lejos?'Ninguna talla se parece mucho. La más cercana es la ':'La que más se parece es la ')+'<b>'+esc(best)+'</b>: '+dif+'.'+(x.stock[best]>0?'':' Ahora está agotada.')}
$f('qP').onchange=function(){var x=byId(this.value);if(x)elige(x.id,false)};
$f('qT').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;qT=b.dataset.t;var x=qX();if(x.id===sel){talla=x.stock[qT]>0?qT:null;pintaPide()}var k=qT;pintaQueda();$f('qT').querySelector('[data-t="'+k+'"]').focus({preventScroll:true})});
$f('qC').addEventListener('input',compara);
$f('qGo').onclick=function(){var x=qX();if(x.stock[qT]>0)pideUna(x,qT);else abreWA('Hola Nativa, quiero que me avisen cuando llegue esta prenda:\n• '+x.n+' ('+x.cod+'), talla '+qT+'\n\n'+PIE)};
/* ===== CATÁLOGO ===== */
var g=$f('grid'),fil='todo',NOM={todo:'Todo',mujer:'Mujer',hombre:'Hombre',basicos:'Básicos',oferta:'Ofertas'};
function deFil(x){return fil==='todo'||x.c===fil||(fil==='oferta'&&pct(x)>0)}
function tallasTxt(x){return x.tallas.map(function(t){return x.stock[t]>0?esc(t):'<s><span class="sr">agotada </span>'+esc(t)+'</s>'}).join('&ensp;')}
function cardHTML(x){var out=!total(x),d=pct(x);
return '<button type="button" class="pd'+(out?' sin':'')+'" data-open="'+esc(x.id)+'"><span class="ph">'+imgTag(x.fotos[0],600,'loading="lazy" decoding="async" width="480" height="600" alt="'+esc(x.n)+'"',x.n)+(out?'<em>Agotada</em>':d?'<em class="of">-'+d+' %</em>':x.tag?'<em>'+esc(x.tag)+'</em>':'')+'</span><b>'+esc(x.n)+'</b><span class="pr">'+soles(x.p)+(d?' <s><span class="sr">antes </span>'+soles(x.o)+'</s>':'')+'</span><span class="ts">'+tallasTxt(x)+'</span><span class="ab">'+(out?'Ver y pedir aviso':'Elegir talla')+'</span></button>'}
function drawGrid(){var vs=P.filter(vis),cs=['todo'];['mujer','hombre','basicos','oferta'].forEach(function(c){if(vs.some(function(x){return x.c===c||(c==='oferta'&&pct(x))}))cs.push(c)});
vs.forEach(function(x){if(x.c&&cs.indexOf(x.c)<0){cs.push(x.c);NOM[x.c]=x.c.charAt(0).toUpperCase()+x.c.slice(1).replace(/-/g,' ')}});if(cs.indexOf(fil)<0)fil='todo';
$f('filters').innerHTML=cs.map(function(c){return '<button type="button" data-f="'+esc(c)+'" aria-pressed="'+(c===fil)+'">'+esc(NOM[c])+'</button>'}).join('');
var st=$f('fT'),v=st.value,ts=[];vs.forEach(function(x){x.tallas.forEach(function(t){if(ts.indexOf(t)<0)ts.push(t)})});var O=['XS','S','M','L','XL','XXL'];ts.sort(function(a,b){var i=O.indexOf(a),j=O.indexOf(b);return (i<0?99:i)-(j<0?99:j)||String(a).localeCompare(b,'es',{numeric:true})});
st.innerHTML='<option value="">Todas</option>'+ts.map(function(t){return '<option'+(t===v?' selected':'')+'>'+esc(t)+'</option>'}).join('');
var t=st.value,xs=vs.filter(function(x){return deFil(x)&&(!t||x.stock[t]>0)});
g.innerHTML=xs.length?xs.map(cardHTML).join(''):'<p class="nada">'+(vs.length?'No hay prendas con ese filtro. Prueba con otra talla.':'Estamos renovando el catálogo. Escríbenos y te contamos qué hay.')+'</p>';
$f('cuantas').textContent=xs.length+(xs.length===1?' prenda':' prendas')+(t?' con talla '+t+' disponible':'');datosPrendas(vs)}
$f('filters').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;fil=b.dataset.f;drawGrid();var n=$f('filters').querySelector('[data-f="'+fil+'"]');if(n)n.focus({preventScroll:true})});
$f('fT').onchange=drawGrid;
document.addEventListener('click',function(e){var op=e.target.closest('[data-open]');if(op)openFx(op.dataset.open,op)});

/* ===== LOOKS (edítalo aquí) =====
   Las prendas de cada look salen de la columna "look" de la hoja.
   piezas: lo que lleva puesto el modelo en la foto: [nombre, cómo reconocerla en la hoja, color que se pide].
   Si una pieza no está en la hoja, la web lo dice y no la cobra.
   DESC: descuento por pedir el look completo (0.10 = 10 %). Si falta una pieza, no hay descuento. */
var DESC=0.10;
var PB=[
{k:1,n:'Para la U',alt:'Modelo con polerón gris con capucha y jean celeste',piezas:[['polerón gris',/poler.*gris/],['jean celeste',/jean.*celeste/]]},
{k:2,n:'Salida de viernes',alt:'Modelo con casaca roja con gorro, polo blanco y jogger negro',piezas:[['casaca roja',/casaca.*roja/],['polo blanco',/polo.*blanco/,'Blanco'],['jogger negro',/jogger.*negro/]]},
{k:3,n:'Full negro',alt:'Modelo con polo negro oversize y jogger negro',piezas:[['polo negro oversize',/polo.*oversize/,'Negro'],['jogger negro',/jogger.*negro/]]},
{k:4,n:'Domingo tranqui',alt:'Modelo con chompa marrón tejida y jean celeste',piezas:[['chompa marrón',/chompa.*marron/,'Marrón'],['jean celeste',/jean.*celeste/]]}
];
var gente=$f('gente'),lk=$f('look'),pbCur=null,pbTalla={};
/* prendas del look que se pueden pedir hoy, en el orden en que se ven en la foto, y las piezas que faltan */
function pbDatos(L){var xs=P.filter(function(x){return vis(x)&&total(x)&&x.lks.indexOf(L.k)>-1}),its=[],falta=[];
L.piezas.forEach(function(z){var x=xs.find(function(y){return its.every(function(i){return i.x!==y})&&z[1].test(norm(y.n))});
if(x)its.push({x:x,col:(x.colores.find(function(c){return c[0]===z[2]})||x.colores[0])[0]});else falta.push(z[0])});
xs.forEach(function(y){if(its.every(function(i){return i.x!==y}))its.push({x:y,col:y.colores[0][0]})});
var f=its.length<L.piezas.length?falta:[],sum=its.reduce(function(a,i){return a+i.x.p},0),ah=f.length||!its.length?0:Math.round(sum*DESC);
return {its:its,falta:f,sum:sum,ah:ah,tot:sum-ah}}
function pbCap(L){var d=pbDatos(L),n=d.its.length;return !n?'Agotado por ahora':(d.falta.length?n+' de '+L.piezas.length:n)+' prendas, '+soles(d.tot)}
gente.innerHTML=PB.map(function(L){return '<button type="button" data-k="'+L.k+'" aria-pressed="false" aria-controls="look"><img src="/perchero/puesta-look'+L.k+'.webp" srcset="/perchero/puesta-look'+L.k+'-s.webp '+AP['look'+L.k]+'w,/perchero/puesta-look'+L.k+'.webp 390w" sizes="(max-width:700px) 120px,185px" width="'+AP['look'+L.k]+'" height="820" loading="lazy" decoding="async" alt="'+L.alt+'"><span><b>'+L.n+'</b><small></small></span></button>'}).join('');
gente.querySelectorAll('small').forEach(function(s){s.style.fontSize='16px'});
var EQUIS='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg>';
function pbPinta(L){var d=pbDatos(L);
lk.innerHTML='<div class="w"><div class="cab"><h3 class="tit" style="font-size:30px">'+L.n+'</h3><button type="button" class="x" data-pbx aria-label="Cerrar el look">'+EQUIS+'</button></div><ul class="its">'+d.its.map(function(i){var x=i.x,id=esc(x.id),n=esc(x.n);
return '<li data-id="'+id+'" data-col="'+esc(i.col)+'"><button type="button" class="th" data-open="'+id+'" aria-label="Ver '+n+'">'+imgTag(x.fotos[0],240,'alt=""',x.n)+'</button><div><b>'+n+', '+soles(x.p)+'</b><small>Color '+esc(i.col.toLowerCase())+'</small><div class="sizes" role="group" aria-label="Talla de '+n+'">'+botones(x,pbTalla[x.id])+'</div></div></li>'}).join('')+'</ul>'+
(d.falta.length?'<p>Por ahora no tenemos en el catálogo: '+d.falta.join(' y ')+'.</p>':'')+
'<div class="cierra"><p class="tit">'+soles(d.tot)+'</p><p>'+(d.ah?'Por separado cuesta '+soles(d.sum)+'. Ahorras '+soles(d.ah)+'.':'Total de las prendas disponibles.')+'<br><b id="pbM" role="status"></b></p><button type="button" class="btn am" data-pbgo'+(d.its.length?'':' disabled')+'>'+(!d.its.length?'Agotado por ahora':d.falta.length?'Pedir lo que hay por WhatsApp':'Pedir el look por WhatsApp')+'</button></div></div>'}
function pbElige(L,baja){pbCur=L;gente.querySelectorAll('button').forEach(function(m){m.setAttribute('aria-pressed',!!L&&m.dataset.k==L.k)});lk.hidden=!L;if(!L)return;pbPinta(L);
if(baja)requestAnimationFrame(function(){var r=lk.getBoundingClientRect();if(r.top>innerHeight*.55)scrollBy({top:r.top-innerHeight*.45,behavior:reduceM()?'auto':'smooth'})})}
function pbDraw(){PB.forEach(function(L,i){gente.children[i].querySelector('small').textContent=pbCap(L)});if(pbCur)pbPinta(pbCur)}
gente.addEventListener('click',function(e){var m=e.target.closest('button');if(!m)return;var L=PB.find(function(y){return y.k==m.dataset.k});pbElige(L===pbCur?null:L,true)});
document.addEventListener('click',function(e){var a=e.target.closest('[data-ver]');if(a)pbElige(PB.find(function(y){return y.k==a.dataset.ver}),false)});
lk.addEventListener('click',function(e){var t=e.target;
if(t.closest('[data-pbx]')){var k=pbCur.k;pbElige(null);gente.querySelector('[data-k="'+k+'"]').focus({preventScroll:true});return}
var sb=t.closest('.sizes button');if(sb){if(sb.disabled)return;var li=sb.closest('li');pbTalla[li.dataset.id]=sb.dataset.t;li.classList.remove('falta');li.querySelectorAll('.sizes button').forEach(function(b){b.setAttribute('aria-pressed',b===sb)});li.querySelector('small').textContent='Color '+li.dataset.col.toLowerCase()+', talla '+sb.dataset.t;$f('pbM').textContent='';return}
if(!t.closest('[data-pbgo]'))return;
var lis=[].slice.call(lk.querySelectorAll('li')),sin=lis.filter(function(l){return !l.querySelector('[aria-pressed=true]')});
if(sin.length){sin.forEach(function(l){l.classList.add('falta');l.querySelector('small').textContent='Elige tu talla'});$f('pbM').textContent='Falta la talla de: '+sin.map(function(l){return minus(byId(l.dataset.id).n)}).join(', ')+'.';var b=sin[0].querySelector('.sizes button:not(:disabled)');if(b)b.focus();return}
var d=pbDatos(pbCur),l=lis.map(function(l){var x=byId(l.dataset.id);return '• 1 x '+x.n+' ('+x.cod+'), color '+l.dataset.col.toLowerCase()+', talla '+l.querySelector('[aria-pressed=true]').dataset.t+': '+soles(x.p)}).join('\n');
abreWA('Hola Nativa, quiero llevar el look *'+pbCur.n+'*:\n'+l+(d.ah?'\n*Look completo (-10 %):* − '+soles(d.ah):'')+'\n*Total:* '+soles(d.tot)+'\n\n'+PIE)});

/* ===== BOLSA ===== */
function addToCart(x,t,col,letra){cartAviso='';var it=cart.find(function(c){return c.id===x.id&&c.t===t&&c.col===col});
if(it){it.q++;if(letra)it.l=letra}else cart.push({id:x.id,n:x.n,cod:x.cod,p:x.p,img:x.fotos[0],t:t,col:col,q:1,l:letra||''});render();aviso(x.n+', talla '+t+', en tu bolsa',1800)}
function aviso(txt,ms){var to=$f('toast');to.textContent=txt;to.classList.add('on');clearTimeout(window._t);window._t=setTimeout(function(){to.classList.remove('on')},ms)}
function suma(){return cart.reduce(function(a,c){return a+c.q*c.p},0)}
function render(){$f('cartN').textContent=cart.reduce(function(a,c){return a+c.q},0);$f('tot').textContent=soles(suma());
var it=$f('items'),av=cartAviso?'<p class="ci-aviso" role="status">'+esc(cartAviso)+'</p>':'';
$f('send').disabled=!cart.length;
if(!cart.length){it.innerHTML=av+'<div class="empty"><b>Tu bolsa está vacía</b>Elige una prenda del catálogo y agrégala.</div>';return}
it.innerHTML=av+cart.map(function(c,i){var n=esc(c.n);return '<div class="ci">'+imgTag(c.img,200,'alt=""')+'<div><b>'+n+'</b><small>'+esc(c.col)+', talla '+esc(c.t)+(c.l?', letra '+esc(c.l):'')+'</small><div class="qty"><button type="button" data-i="'+i+'" data-d="-1" aria-label="Quitar uno: '+n+'">−</button><span>'+c.q+'</span><button type="button" data-i="'+i+'" data-d="1" aria-label="Agregar uno: '+n+'">+</button></div></div><b>'+soles(c.p*c.q)+'</b></div>'}).join('')}
/* si la hoja cambió: precio nuevo en la bolsa y fuera lo que ya no está disponible */
function syncCart(){if(!cart.length)return;var fuera=[],cambio=[];
cart=cart.filter(function(c){var x=byId(c.id);
if(!vis(x)||!(x.stock[c.t]>0)){if(fuera.indexOf(c.n)<0)fuera.push(c.n+' (talla '+c.t+')');return false}
if(x.p!==c.p&&cambio.indexOf(x.n)<0)cambio.push(x.n);c.p=x.p;c.n=x.n;c.img=x.fotos[0];return true});
cartAviso=[fuera.length?'Ya no está disponible: '+fuera.join(', ')+'. La quitamos de tu bolsa.':'',cambio.length?'Actualizamos el precio de: '+cambio.join(', ')+'.':''].join(' ').trim();
render();if(cartAviso)aviso(cartAviso,4500)}
$f('items').addEventListener('click',function(e){var b=e.target.closest('button[data-i]');if(!b)return;cartAviso='';var i=+b.dataset.i,d=+b.dataset.d,c=cart[i];if(d>0&&c.q>=20){cartAviso='Para más de 20 unidades, escríbenos por WhatsApp.'}else c.q+=d;if(c.q<1)cart.splice(i,1);render();var n=$f('items').querySelector('[data-i="'+Math.min(i,cart.length-1)+'"][data-d="'+d+'"]');(n||$f('close')).focus()});
$f('acepto').addEventListener('change',function(){this.setCustomValidity('')});
function ciudad(){$f('ciuL').hidden=$f('ent').value!=='agencia'}$f('ent').onchange=ciudad;ciudad();
$f('ciu').addEventListener('input',function(){this.setCustomValidity('')});
var dr=$f('drawer'),ov=$f('ov'),drDe=null;
function openCart(v){if(v)$f('toast').classList.remove('on');if(v)drDe=document.activeElement;dr.classList.toggle('on',v);ov.classList.toggle('on',v);document.body.classList.toggle('lock',v);if(v)setTimeout(function(){$f('close').focus()},60);else if(drDe&&drDe.focus)drDe.focus({preventScroll:true})}
$f('cartBtn').onclick=function(){openCart(true)};$f('close').onclick=ov.onclick=function(){openCart(false)};
function atrapa(e,caja){var f=[].slice.call(caja.querySelectorAll('button:not([disabled]),[href],input,select')).filter(function(el){return el.offsetParent!==null});if(!f.length)return;var a=f[0],z=f[f.length-1];
if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}
document.addEventListener('keydown',function(e){if(!dr.classList.contains('on'))return;if(e.key==='Escape')openCart(false);if(e.key==='Tab')atrapa(e,dr)});
$f('send').onclick=function(){if(!cart.length)return;
var c=$f('ciu'),en=$f('ent').value,ciu=c.value.replace(/\s+/g,' ').trim();if(en==='agencia'){c.setCustomValidity(ciu?'':'Escribe a qué ciudad lo enviamos');if(!c.reportValidity())return}
var ok=$f('acepto');ok.setCustomValidity(ok.checked?'':'Marca esta casilla para enviar tu pedido');if(!ok.reportValidity())return;
var l=cart.map(function(c){return '• '+(c.l?'Letra '+c.l+': ':'')+c.q+' x '+c.n+' ('+c.cod+'), color '+c.col.toLowerCase()+', talla '+c.t+': '+soles(c.p*c.q)}).join('\n'),nom=$f('nom').value.replace(/\s+/g,' ').trim();
abreWA('Hola Nativa, quiero hacer este pedido:\n'+l+'\n*Total de prendas:* '+soles(suma())+'\n*Entrega:* '+(en==='agencia'?'envío a '+ciu:en)+(nom?'\n*Nombre:* '+nom:'')+'\n\nAcepté la política de privacidad.\n'+PIE)};
render();
/* ===== ficha de producto ===== */
var fx=document.getElementById('fx'),fxBox=document.getElementById('fxBox'),fxS=document.getElementById('fxS'),fxD=document.getElementById('fxD'),fxI=document.getElementById('fxI'),
fxPrev=document.getElementById('fxPrev'),fxNext=document.getElementById('fxNext'),fxGuide=document.getElementById('fxGuide'),
fxAdd=document.getElementById('fxAdd'),fxWa=document.getElementById('fxWa');
var cur=null,curCol=0,curT=null,fxFrom=null,fxHist=false;
function fillFx(x){
cur=x;curCol=0;curT=null;
$f('fxC').textContent='Código '+x.cod;$f('fxN').textContent=x.n;
$f('fxP').innerHTML=priceHTML(x);
fxS.innerHTML=x.fotos.map(function(f,i){return '<figure class="fx-sl">'+imgTag(f,800,'alt="'+esc(x.n)+': '+f.v.toLowerCase()+'"'+(i?' loading="lazy"':'')+' draggable="false"',x.n)+'<figcaption>'+f.v+'</figcaption></figure>'}).join('');
fxD.innerHTML=x.fotos.map(function(f,i){return '<button type="button" aria-label="Ver foto: '+f.v.toLowerCase()+'"'+(i?'':' aria-current="true"')+' data-i="'+i+'"></button>'}).join('');
fxS.scrollLeft=0;fxS.classList.remove('zoomed');dotState();fxS.parentNode.querySelector('.fx-hint').hidden=!fxS.querySelector('img');
$f('fxCo').innerHTML=x.colores.map(function(c,i){return '<button type="button" aria-pressed="'+(i===0)+'" aria-label="'+esc(c[0])+'" title="'+esc(c[0])+'" data-c="'+i+'"><i style="background:'+esc(c[1])+'"></i></button>'}).join('');
$f('fxCn').textContent=x.colores[0][0];
$f('fxT').innerHTML=botones(x,curT);
/* guía de tallas solo si la prenda tiene medidas (las prendas nuevas de la hoja no tienen) */
var h=GUIA[x.tipo],gt=h&&x.medidas?x.tallas.filter(function(t){return x.medidas[t]}):[];
fxGuide.innerHTML=!gt.length?'':'<h3>Medidas de cada talla</h3><table><thead><tr><th scope="col">Talla</th>'+h.map(function(c){return '<th scope="col">'+c+'</th>'}).join('')+'</tr></thead><tbody>'+gt.map(function(t){return '<tr data-t="'+esc(t)+'"><td>'+esc(t)+'</td>'+x.medidas[t].map(function(v){return '<td>'+v+'</td>'}).join('')+'</tr>'}).join('')+'</tbody></table><p>Medidas de la prenda en centímetros, tomadas en plano'+(x.tipo==='sup'?' (pecho: contorno; manga: desde el hombro)':' (cintura y cadera: contorno; largo: desde la cintura)')+'.</p>';
fxGuide.hidden=!gt.length;
var m=$f('fxM');m.hidden=!x.modelo;m.textContent=x.modelo?x.modelo+'.':'';
var det=[['Descripción',x.desc],['Material',x.material],['Calce',x.calce],['Cuidado',x.cuidado]].filter(function(r){return r[1]});
var dl=$f('fxDet');dl.hidden=!det.length;dl.innerHTML=det.map(function(r){return '<div><dt>'+r[0]+'</dt><dd>'+r[1]+'</dd></div>'}).join('');
var lk=(x.look||[]).map(byId).filter(vis),fl=$f('fxL');fl.parentNode.hidden=!lk.length;
fl.innerHTML=lk.map(function(y){return '<button type="button" data-look="'+esc(y.id)+'"><span class="im">'+imgTag(y.fotos[0],400,'loading="lazy" alt=""')+'</span><b>'+esc(y.n)+'</b><span>'+soles(y.p)+'</span></button>'}).join('');
sizeState();fxI.scrollTop=0;fxBox.scrollTop=0}
function sizeState(){
var x=cur,st=$f('fxSt'),out=!total(x);
$f('fxTn').textContent=out?'agotada en todas las tallas':curT||'elige una';
$f('fxT').querySelectorAll('button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.t===curT)});
fxGuide.querySelectorAll('tr[data-t]').forEach(function(r){r.classList.toggle('on',r.dataset.t===curT)});
st.className='fx-stock'+(out?' low':'');
st.textContent=out?'Sin stock por ahora. Escríbenos y te avisamos cuando llegue.':curT?'Hay stock en talla '+curT+'.':'';
fxAdd.hidden=out;fxAdd.textContent='Agregar a mi bolsa';
fxWa.textContent=out?'Avísame por WhatsApp cuando llegue':curT?'Pedir talla '+curT+' por WhatsApp':'Pedir por WhatsApp'}
function faltaT(){if(curT)return false;var s=$f('fxSt');s.className='fx-stock low';s.textContent='Elige tu talla.';var b=$f('fxT').querySelector('button:not(:disabled)');if(b){b.focus();b.scrollIntoView({block:'center'})}return true}
function dotState(){var w=fxS.clientWidth||1,i=Math.round(fxS.scrollLeft/w),n=fxS.children.length;
fxD.querySelectorAll('button').forEach(function(b,j){b.setAttribute('aria-current',j===i)});fxPrev.disabled=i<=0;fxNext.disabled=i>=n-1}
function unzoom(){fxS.querySelectorAll('.zoom').forEach(function(f){f.classList.remove('zoom');f.querySelector('img').style.transformOrigin=''});fxS.classList.remove('zoomed')}
function goSlide(i){unzoom();fundido(fxS);fxS.scrollTo({left:i*fxS.clientWidth,behavior:reduceM()?'auto':'smooth'})}
/* con "reducir movimiento": lo que cambia de sitio aparece con un fundido, no salta */
function fundido(el){if(el&&el.animate&&reduceM())el.animate([{opacity:0,offset:0}],{duration:280,easing:'ease-out'})}
fxS.addEventListener('scroll',function(){requestAnimationFrame(dotState)},{passive:true});
fxPrev.onclick=function(){goSlide(Math.round(fxS.scrollLeft/fxS.clientWidth)-1)};
fxNext.onclick=function(){goSlide(Math.round(fxS.scrollLeft/fxS.clientWidth)+1)};
fxD.addEventListener('click',function(e){var b=e.target.closest('button');if(b)goSlide(+b.dataset.i)});
/* zoom: tocar la foto la amplía; mover el dedo o el mouse recorre la foto; tocar otra vez la cierra */
function origin(fig,e){var r=fig.getBoundingClientRect(),px=(e.clientX-r.left)/r.width*100,py=(e.clientY-r.top)/r.height*100;fig.querySelector('img').style.transformOrigin=Math.max(0,Math.min(100,px))+'% '+Math.max(0,Math.min(100,py))+'%'}
fxS.addEventListener('click',function(e){var fig=e.target.closest('.fx-sl');if(!fig)return;fundido(fig.querySelector('img'));if(fig.classList.contains('zoom')){unzoom();return}origin(fig,e);fig.classList.add('zoom');fxS.classList.add('zoomed')});
fxS.addEventListener('pointermove',function(e){var fig=e.target.closest('.fx-sl.zoom');if(fig)origin(fig,e)});
$f('fxCo').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;curCol=+b.dataset.c;this.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});$f('fxCn').textContent=cur.colores[curCol][0]});
$f('fxT').addEventListener('click',function(e){var b=e.target.closest('button');if(!b||b.disabled)return;curT=b.dataset.t;sizeState()});
fxAdd.onclick=function(){if(faltaT()||!vis(cur)||!(cur.stock[curT]>0))return;if(fxAdd._e)return;fxAdd._e=1;addToCart(cur,curT,cur.colores[curCol][0]);fxAdd.textContent='Está en tu bolsa';setTimeout(function(){fxAdd._e=0;sizeState()},1200)};
fxWa.onclick=function(){var x=cur,col=x.colores[curCol][0];if(!total(x)){avisa(x,col);return}if(faltaT())return;pideUna(x,curT,col)};
$f('fxL').addEventListener('click',function(e){var b=e.target.closest('[data-look]');if(!b)return;fillFx(byId(b.dataset.look));fundido(fxBox);$f('fxX').focus()});
function openFx(id,from){var x=byId(id);if(!vis(x))return;fillFx(x);
if(fx.hidden){fxFrom=from||document.activeElement;fx.hidden=false;document.body.classList.add('lock');requestAnimationFrame(function(){fx.classList.add('on');fundido(fx)});
history.pushState({fx:1},'');fxHist=true;setTimeout(function(){$f('fxX').focus()},60)}}
function closeFx(fromPop){if(fx.hidden)return;unzoom();fx.classList.remove('on');document.body.classList.remove('lock');
setTimeout(function(){if(!fx.classList.contains('on'))fx.hidden=true},300);
if(!fromPop&&fxHist){fxHist=false;history.back()}fxHist=fromPop?false:fxHist;
if(fxFrom&&fxFrom.focus)fxFrom.focus({preventScroll:true})}
$f('fxX').onclick=function(){closeFx(false)};
$f('fxBg').onclick=function(){closeFx(false)};
addEventListener('popstate',function(){if(!fx.hidden){fxHist=false;closeFx(true)}});
document.addEventListener('keydown',function(e){if(fx.hidden)return;
if(e.key==='Escape'){closeFx(false);return}
if(e.key==='ArrowRight'&&!e.target.closest('.fx-info'))fxNext.click();
if(e.key==='ArrowLeft'&&!e.target.closest('.fx-info'))fxPrev.click();
if(e.key==='Tab')atrapa(e,fx)});

/* menú de celular */
var bg=$f('burger'),mn=$f('mnav');
function menu(v){bg.setAttribute('aria-expanded',v);bg.setAttribute('aria-label',v?'Cerrar menú':'Abrir menú');document.body.classList.toggle('lock',v);
if(v){mn.hidden=false;requestAnimationFrame(function(){if(bg.getAttribute('aria-expanded')==='true')mn.classList.add('on')});setTimeout(function(){if(!mn.hidden)mn.querySelector('a').focus()},60)}
else{mn.classList.remove('on');setTimeout(function(){if(bg.getAttribute('aria-expanded')!=='true')mn.hidden=true},220)}}
bg.onclick=function(){menu(bg.getAttribute('aria-expanded')!=='true')};
mn.addEventListener('click',function(e){if(e.target.closest('a'))menu(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&bg.getAttribute('aria-expanded')==='true'){menu(false);bg.focus()}});
addEventListener('resize',function(){if(innerWidth>1020&&bg.getAttribute('aria-expanded')==='true')menu(false);flechas()});
document.addEventListener('click',function(e){if(e.target.closest('[data-lr]'))$f('lr').showModal()});

pintaPerchas();pintaModelo();pintaPide();pintaQueda();pbDraw();drawGrid();

/* ===== leer la hoja de Google Sheets y cambiar el catálogo sin que se note ===== */
var ultimaCarga=0;
function firma(x){return [x.id,x.n,x.p,x.o,x.c,x.tag,x.hidden,x.tallas.join(),x.tallas.map(function(t){return x.stock[t]}).join(),x.fotos[0].id,x.lks,x.fg,x.fp].join('|')}
function aplicar(rows){var antes=P.map(firma).join('~'),nuevo=armar(rows);if(nuevo.map(firma).join('~')===antes)return;
P=nuevo;pintaPerchas();pintaModelo();pintaPide();pintaQueda();pbDraw();drawGrid();
if(!fx.hidden&&cur){var y=byId(cur.id),t=curT;if(!vis(y))closeFx(false);else{fillFx(y);if(t&&y.stock[t]>0){curT=t;sizeState()}}}
syncCart()}
function cargarHoja(){ultimaCarga=Date.now();
var ctl=window.AbortController?new AbortController():null,tm=setTimeout(function(){if(ctl)ctl.abort()},8000);
fetch(csvPrueba||SHEET,{cache:'no-store',signal:ctl?ctl.signal:undefined}).then(function(r){if(!r.ok)throw Error('respuesta '+r.status);return r.text()}).then(function(t){
clearTimeout(tm);var rows=leerHoja(t);if(!rows)throw Error('la hoja no tiene filas válidas');
try{localStorage.setItem(CACHE,JSON.stringify({t:Date.now(),rows:rows}))}catch(e){}
aplicar(rows)}).catch(function(e){clearTimeout(tm);console.warn('Catálogo: no se pudo leer la hoja ('+(e&&e.message)+'). Se muestra el último catálogo guardado.')})}
cargarHoja();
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
vivoMod=1;var s=document.createElement('script');s.src='/envivo/envivo.js';s.onload=function(){EnVivo.montar({datos:vivoUrl,texto:t,despues:$f('pide'),menus:[document.querySelector('.links'),mn],insignia:document.querySelector('.acts'),
prenda:function(cod){var b=baseDe(idKey(cod)),x=P.find(function(y){return y.cod===idKey(cod)||(b&&y.id===b.id)});return vis(x)?{n:x.n,precio:soles(x.p),foto:cuelga(x)?srcG(x):foto(x.fotos[0],440),grande:cuelga(x)?srcG(x,1):foto(x.fotos[0],900),recorte:!!delPer(x)&&!x.fg,tallas:x.tallas.map(function(t){return {t:t,hay:x.stock[t]>0}}),ref:x}:null},
agregar:function(p,t,letra){addToCart(p.ref,t,p.ref.colores[0][0],letra)},ver:function(){openCart(true)}})};s.onerror=function(){vivoMod=null};document.head.appendChild(s)}).catch(function(e){console.warn('En vivo: no se pudo leer la pestaña ('+e.message+').')})}
if(vivoUrl)(function(){var ya=false;function va(){if(ya)return;ya=true;miraVivo();setInterval(miraVivo,60000);document.addEventListener('visibilitychange',miraVivo)}
/* espera a que la página termine de cargar, pero no más de 4 segundos si el internet es lento */
addEventListener('load',function(){setTimeout(va,300)});setTimeout(va,4000)})();
