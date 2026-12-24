"use strict";
/* =====================================================================
   1. FOTOS DE CADA PRENDA
   número de la prenda: [nombre de sus fotos en /fotos, ancho de la foto puesta (0 = todavía no tiene), sección, tipo, ancho de la foto sola si no es 1752]
   sección: M mujer, H hombre, MH las dos.
   Una prenda sin línea aquí NO se muestra, aunque esté en la hoja.
   ===================================================================== */
var FOTOS={
2:['negra',1040,'H','Casacas'],
3:['polo',620,'MH','Camisas y polos'],
4:['conjunto',0,'H','Conjuntos',1584],
5:['camisa',696,'MH','Camisas y polos'],
6:['polonegro',0,'MH','Camisas y polos'],
7:['mostaza',1151,'M','Chompas'],
8:['roja',918,'MH','Casacas'],
9:['blusa',1098,'M','Camisas y polos'],
10:['terracota',1320,'H','Chompas'],
11:['celeste',0,'H','Camisas y polos'],
12:['jean',1013,'M','Pantalones'],
13:['palazzo',1003,'M','Pantalones'],
14:['cargo',694,'H','Pantalones'],
15:['joggergris',0,'MH','Pantalones'],
16:['marron',950,'M','Chompas'],
17:['poleron',897,'H','Chompas'],
18:['joggernegro',0,'MH','Pantalones']
/* ----- SIN FOTO NUEVA: no se muestra -----
   Para activarla: crea sus fotos con nativa-direcciones/estudio-armado/fotos.py y quita las dos barras de su línea. */
// ,1:['neon',0,'H','Chompas']   NAT-001 Polera verde neón
};
/* mientras la hoja llame así a una prenda, no se muestra (la 10 fue "Pack casual" y su foto nueva es solo la chompa) */
var OCULTA_SI={10:/pack/};
/* estas dos salen siempre en Mujer y en Hombre, diga lo que diga la hoja */
var EN_LAS_DOS=[5,8];

/* ===== 2. INICIO Y LOOKS: filas de prendas y qué lleva cada look ===== */
var FILAS={frio:[2,8,16,10],diario:[12,5,3,15]};
/* cada look es la ropa de UNA persona. El polerón gris (17) y la casaca roja (8) salen en la misma foto, pero son de dos personas: no van juntos */
var LOOKS=[[2,3,14],[16,12],[9,12],[5,13],[7,12]];
/* foto de cada look, en el mismo orden: [foto de campaña, descripción, posición] */
var FOTO_LOOK=[['c2','Joven con casaca negra, polo blanco y pantalón cargo junto a una pared clara','50% 78%'],['c3','Joven con chompa marrón de trenzas y jean, sentada en unas gradas de piedra'],['c8','Joven con blusa de flores y jean apoya un brazo en la baranda de una terraza'],['c5','Joven con camisa blanca y pantalón verde camina junto a un olivo'],['c7','Joven con chompa mostaza y jean sonríe junto a una pared blanca']];
/* foto de cuerpo entero que cierra la página de cada prenda: [foto de campaña, descripción, posición] */
var ENTERA={2:['c2','Joven con casaca negra y pantalón cargo','50% 90%'],3:['c2','Joven con polo blanco, casaca negra y pantalón cargo','50% 90%'],14:['c2','Joven con pantalón cargo y casaca negra','50% 100%'],16:['c3b','Joven ríe sentada con la chompa marrón'],12:['c3','Joven con chompa marrón y jean sentada en unas gradas'],5:['c5','Joven con camisa blanca y pantalón verde'],13:['c5','Joven con pantalón verde y camisa blanca'],7:['c7','Joven con chompa mostaza y jean'],9:['c8','Joven con blusa de flores y jean']};
/* la foto puesta del polo muestra sobre todo la casaca: no va primero ni aparece al pasar el mouse */
var PUESTA_NO=[3];
/* en el catálogo estas salen primero puestas, para que no todo sean fotos de estudio */
var PUESTA_1=[16,9];
/* con qué combinan las que no salen en un look */
var COMBINA={8:[14],17:[14],10:[14,2],4:[3,2],6:[15],15:[6,17],18:[3,17],11:[14]};
/* «También van con»: solo si quieres elegirlas tú; las demás se eligen solas */
var TAMBIEN={2:[17,6,18,10]};
var TIPOS=['Casacas','Chompas','Camisas y polos','Pantalones','Conjuntos'];
/* colores del filtro: nombre, muestra y qué palabras del color de la prenda entran ahí */
var COLORES=[['Negro','#1e1d1c',/negr/],['Blanco','#fff',/blanc/],['Gris','#8d8f90',/gris/],['Celeste','#9dbad3',/celeste/],['Marrón','#6e4a36',/marron/],['Terracota','#9e5540',/terracota/],['Mostaza','#b47e1e',/mostaza/],['Rojo','#b72c32',/roj/],['Verde','#656751',/verde/],['Beige','#baaa92',/beige|crema/]];
var PAGINA=12; /* prendas que se ven antes de «Ver las que faltan» */

/* =====================================================================
   3. DATOS DE RESPALDO
   Nombre, precio (p), precio anterior (o), categoría (c), tallas y agotadas los manda la hoja de Google.
   Lo de aquí se usa solo si la hoja no carga y nunca cargó en ese navegador.
   Las medidas, el color, la descripción (desc), el material (mat) y el cuidado (cui) salen siempre de aquí.
   - tipo: 'sup' (contorno de pecho, largo y manga) o 'pant' (contorno de cintura, contorno de cadera y largo), en cm.
   - stock: 0 = agotada.
   ===================================================================== */
var P=[
{id:1,cod:'NAT-001',n:'Polera verde neón',c:'hombre',p:95,color:'Verde neón',tipo:'sup',tallas:['S','M','L','XL'],
 medidas:{S:[108,64,56],M:[114,66,57],L:[120,68,58],XL:[126,70,59]},stock:{S:3,M:2,L:5,XL:0},
 desc:'Polera de frisa gruesa con capucha, bolsillo canguro y puños elásticos. Abriga en las mañanas frías sin pesar.',
 mat:'80 % algodón, 20 % poliéster (frisa)',cui:'Lavar al revés en agua fría. No usar secadora.'},
{id:2,cod:'NAT-002',n:'Casaca negra urbana',c:'hombre',p:149,color:'Negro',tipo:'sup',tallas:['S','M','L','XL'],
 medidas:{S:[104,68,63],M:[110,70,64],L:[116,72,65],XL:[122,74,66]},stock:{S:0,M:2,L:4,XL:1},
 desc:'Casaca negra con capucha, cierre completo y bolsillos laterales con cierre.',
 mat:'100 % poliéster',cui:'Lavar a mano en agua fría. No usar secadora ni lejía.'},
{id:3,cod:'NAT-003',n:'Polo básico blanco',c:'basicos',p:35,color:'Blanco',tipo:'sup',tallas:['S','M','L','XL'],
 medidas:{S:[94,68,19],M:[100,70,20],L:[106,72,21],XL:[112,74,22]},stock:{S:6,M:3,L:8,XL:2},
 desc:'El polo que combina con todo: cuello redondo y tela suave que no se transparenta.',
 mat:'100 % algodón peinado',cui:'Lavar en máquina con agua fría. Planchar al revés.'},
{id:4,cod:'NAT-004',n:'Conjunto urbano',c:'hombre',p:129,o:159,color:'Gris plomo',tipo:'sup',tallas:['S','M','L','XL'],
 medidas:{S:[110,62,55],M:[116,64,56],L:[122,66,57],XL:[128,68,58]},stock:{S:2,M:4,L:3,XL:0},
 desc:'Polerón con capucha y jogger del mismo color, en un solo pedido. Las medidas son del polerón.',
 mat:'80 % algodón, 20 % poliéster (frisa)',cui:'Lavar por separado en agua fría. No usar secadora.'},
{id:5,cod:'NAT-005',n:'Camisa blanca clásica',c:'hombre',p:69,color:'Blanco',tipo:'sup',tallas:['S','M','L','XL'],
 medidas:{S:[100,72,62],M:[106,74,63],L:[112,76,64],XL:[118,78,65]},stock:{S:4,M:5,L:2,XL:3},
 desc:'Camisa de manga larga con cuello clásico. Va igual con jean o con pantalón de vestir.',
 mat:'100 % algodón popelina',cui:'Lavar en máquina a 30 °C. Planchar con la plancha tibia.'},
{id:6,cod:'NAT-006',n:'Polo oversize negro',c:'basicos',p:39,color:'Negro',tipo:'sup',tallas:['S','M','L','XL'],
 medidas:{S:[112,70,24],M:[118,72,25],L:[124,74,26],XL:[130,76,27]},stock:{S:5,M:6,L:4,XL:3},
 desc:'Polo de hombros caídos y tela gruesa que cae bonito. Pídelo en tu talla de siempre para el efecto holgado.',
 mat:'100 % algodón jersey',cui:'Lavar al revés en agua fría. Secar a la sombra.'},
{id:7,cod:'NAT-007',n:'Chompa mostaza',c:'oferta',p:62,o:89,color:'Mostaza',tipo:'sup',tallas:['S','M','L','XL'],
 medidas:{S:[100,62,58],M:[106,64,59],L:[112,66,60],XL:[118,68,61]},stock:{S:1,M:0,L:0,XL:0},
 desc:'Chompa de punto grueso y cuello redondo, para las noches frías.',
 mat:'70 % acrílico, 30 % lana',cui:'Lavar a mano en agua fría. Secar estirada en horizontal.'},
{id:8,cod:'NAT-008',n:'Casaca roja con gorro',c:'hombre',p:139,color:'Rojo',tipo:'sup',tallas:['S','M','L','XL'],
 medidas:{S:[108,68,64],M:[114,70,65],L:[120,72,66],XL:[126,74,67]},stock:{S:2,M:3,L:1,XL:2},
 desc:'Casaca con capucha, cierre completo y puños ajustables. Liviana, pero abriga.',
 mat:'100 % nailon por fuera, relleno de poliéster',cui:'Lavar a mano en agua fría. No planchar.'},
{id:9,cod:'NAT-009',n:'Blusa estampada',c:'mujer',p:59,color:'Crema con flores',tipo:'sup',tallas:['S','M','L','XL'],
 medidas:{S:[92,60,42],M:[96,62,43],L:[100,64,44],XL:[106,66,45]},stock:{S:4,M:3,L:2,XL:0},
 desc:'Blusa de manga corta con flores pequeñas. Fresca para el día y arreglada para salir.',
 mat:'100 % viscosa',cui:'Lavar a mano sin retorcer. Planchar con la plancha tibia.'},
{id:10,cod:'NAT-010',n:'Chompa de cuello alto',c:'hombre',p:79,color:'Terracota',tipo:'sup',tallas:['S','M','L','XL'],
 medidas:{S:[104,62,57],M:[110,64,58],L:[116,66,59],XL:[122,68,60]},stock:{S:3,M:2,L:2,XL:1},
 desc:'Chompa de punto fino con cuello alto doblado. Se usa sola o debajo de una casaca.',
 mat:'100 % acrílico',cui:'Lavar por separado en agua fría. Secar a la sombra.'},
{id:11,cod:'NAT-011',n:'Camisa celeste',c:'hombre',p:65,color:'Celeste',tipo:'sup',tallas:['S','M','L','XL'],
 medidas:{S:[102,72,62],M:[108,74,63],L:[114,76,64],XL:[120,78,65]},stock:{S:1,M:1,L:1,XL:1},
 desc:'Camisa de manga larga, celeste, con cuello clásico y botones blancos.',
 mat:'100 % algodón oxford',cui:'Lavar en máquina con agua fría. Planchar tibio.'},
{id:12,cod:'NAT-012',n:'Jean wide leg celeste',c:'mujer',p:119,color:'Celeste',tipo:'pant',tallas:['26','28','30','32'],
 medidas:{'26':[66,92,104],'28':[71,97,105],'30':[76,102,106],'32':[81,107,107]},stock:{'26':2,'28':4,'30':3,'32':1},
 desc:'Jean de tiro alto y pierna ancha, con lavado claro y sin roturas.',
 mat:'98 % algodón, 2 % elastano',cui:'Lavar al revés en agua fría. No usar secadora.'},
{id:13,cod:'NAT-013',n:'Pantalón palazzo verde',c:'mujer',p:89,color:'Verde oliva',tipo:'pant',tallas:['S','M','L','XL'],
 medidas:{S:[64,96,102],M:[68,100,103],L:[72,104,104],XL:[78,110,105]},stock:{S:2,M:3,L:0,XL:2},
 desc:'Pantalón de pierna amplia y tiro alto. Fresco y cómodo.',
 mat:'55 % lino, 45 % algodón',cui:'Lavar a mano en agua fría. Planchar con vapor.'},
{id:14,cod:'NAT-014',n:'Pantalón cargo',c:'hombre',p:115,color:'Beige',tipo:'pant',tallas:['28','30','32','34'],
 medidas:{'28':[74,98,102],'30':[79,103,103],'32':[84,108,104],'34':[89,113,105]},stock:{'28':3,'30':2,'32':5,'34':1},
 desc:'Pantalón beige con bolsillos grandes a los lados y pierna recta.',
 mat:'100 % algodón drill',cui:'Lavar en máquina con agua fría. Secar a la sombra.'},
{id:15,cod:'NAT-015',n:'Jogger básico gris',c:'basicos',p:55,color:'Gris jaspe',tipo:'pant',tallas:['S','M','L','XL'],
 medidas:{S:[66,98,98],M:[70,102,99],L:[74,106,100],XL:[80,112,101]},stock:{S:4,M:2,L:3,XL:2},
 desc:'Jogger de frisa con cordón en la cintura y puños en la basta. Para la casa, el gimnasio o la calle.',
 mat:'80 % algodón, 20 % poliéster (frisa)',cui:'Lavar al revés en agua fría. No usar secadora.'},
{id:16,cod:'NAT-016',n:'Chompa tejida marrón',c:'mujer',p:85,color:'Marrón',tipo:'sup',tallas:['S','M','L','XL'],
 medidas:{S:[96,58,56],M:[100,60,57],L:[106,62,58],XL:[112,64,59]},stock:{S:2,M:3,L:2,XL:1},
 desc:'Chompa de punto grueso con trenzas al frente y cuello redondo.',
 mat:'50 % lana de alpaca, 50 % acrílico',cui:'Lavar a mano en agua fría. Secar estirada en horizontal.'},
{id:17,cod:'NAT-017',n:'Polerón gris con capucha',c:'hombre',p:99,color:'Gris',tipo:'sup',tallas:['S','M','L','XL'],
 medidas:{S:[108,66,60],M:[114,68,61],L:[120,70,62],XL:[126,72,63]},stock:{S:3,M:4,L:3,XL:2},
 desc:'Polerón de frisa con capucha, cordón y bolsillo canguro. Combina con jean o con jogger.',
 mat:'80 % algodón, 20 % poliéster (frisa)',cui:'Lavar al revés en agua fría. No usar secadora.'},
{id:18,cod:'NAT-018',n:'Jogger negro',c:'basicos',p:59,color:'Negro',tipo:'pant',tallas:['S','M','L','XL'],
 medidas:{S:[68,100,99],M:[72,104,100],L:[76,108,101],XL:[82,114,102]},stock:{S:4,M:4,L:3,XL:2},
 desc:'Jogger con pretina elástica, cordón, bolsillos a los lados y puños en la basta.',
 mat:'80 % algodón, 20 % poliéster (frisa)',cui:'Lavar al revés en agua fría. No usar secadora.'}
];

/* ===== 4. LECTURA DE LA HOJA DE GOOGLE ===== */
var SHEET='https://docs.google.com/spreadsheets/d/e/2PACX-1vRXjpkOKggMn6F6UtCkuyh0G_SAgSSXmV0-WrEFVqd-FBxr4XNPFACbz58j_RSLCPi0pl1DsbpsHqLH/pub?gid=493965349&single=true&output=csv';
/* prueba local: ?csv=archivo.csv (solo archivos de esta misma página) */
var csvPrueba=(location.search.match(/[?&]csv=([\w\-\/]+\.csv)(?:&|$)/)||[])[1];
var CACHE='nativa-catalogo-v3'+(csvPrueba?'-prueba':''),BOL='nativa-bolsa-v1',BASE=P,cart=[],cartAviso='';
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function soles(n){n=Math.round(n*100)/100;return 'S/ '+(n%1?n.toFixed(2):n)}
function byId(id){return P.find(function(p){return p.id==id})}
function norm(s){return String(s==null?'':s).trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ')}
function $(i){return document.getElementById(i)}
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
/* prendas nuevas que agregues en la hoja (NAT-019 en adelante): usan la foto de la hoja y el tipo sale del nombre */
function tipoDe(n){n=norm(n);return /conjunto|pack/.test(n)?'Conjuntos':/casaca|parka|abrigo/.test(n)?'Casacas':/chompa|poler|sueter|cardigan/.test(n)?'Chompas':/pantal|jean|jogger|short|falda/.test(n)?'Pantalones':/camis|polo|blusa|top/.test(n)?'Camisas y polos':''}
function secDe(x,s){return EN_LAS_DOS.indexOf(x.id)>-1||x.c==='basicos'?'MH':x.c==='mujer'?'M':x.c==='hombre'?'H':s||'MH'}
/* une las filas de la hoja con los datos de la web */
function armar(rows){var usados={},lista=[];
rows.slice().sort(function(a,b){return a.ord-b.ord||a.i-b.i}).forEach(function(r){
var b=baseDe(r.id);if(b&&usados[b.id]){console.warn('Catálogo: '+r.id+' repite una prenda que ya está en la hoja.');return}
var x=b?Object.assign({},b):{id:r.id,cod:r.id},f=b&&FOTOS[b.id];
x.n=r.n;x.p=r.p;x.o=r.o;x.c=r.c;x.tallas=r.t;x.stock={};r.t.forEach(function(t){x.stock[t]=r.a.indexOf(t)<0?1:0});
if(b){usados[b.id]=1;x.k=f&&f[0];x.pu=f&&f[1];x.tt=f&&f[3];x.an=f&&f[4]||1752}else{x.foto=r.f;x.tt=tipoDe(r.n);x.tipo=x.tt==='Pantalones'?'pant':'sup'}
x.s=secDe(x,f&&f[2]);x.hidden=!r.d||!(x.k||x.foto)||!!(OCULTA_SI[x.id]&&OCULTA_SI[x.id].test(norm(x.n)));
x.url='#p-'+(x.k||String(x.cod).toLowerCase());lista.push(x)});return lista}
var baseRows=BASE.map(function(b,i){return {id:b.cod,n:b.n,p:b.p,o:b.o||0,c:b.c,t:b.tallas,a:b.tallas.filter(function(t){return !(b.stock[t]>0)}),d:true,ord:i,i:i}});
function guardado(){try{var c=JSON.parse(localStorage.getItem(CACHE));if(c&&c.rows&&c.rows.length&&c.rows.every(function(r){return r.id&&r.n&&r.p>0&&r.t&&r.a}))return c.rows}catch(e){}return null}
P=armar(guardado()||baseRows);
function vis(x){return !!x&&!x.hidden}
function total(x){return x.tallas.reduce(function(a,t){return a+(x.stock[t]||0)},0)}
function hay(x){return vis(x)&&total(x)>0}
function esPant(x){return x.tipo==='pant'}
/* de lado a lado: la mitad del contorno */
function med(x,t){var m=x.medidas&&x.medidas[t];return m?(esPant(x)?[m[0]/2,m[1]/2,m[2]]:[m[0]/2,m[1],m[2]]):null}
function cm(n){return String(Math.round(n*10)/10).replace('.',',')}
function lee(v){v=String(v||'').trim();return /^\d+([.,]\d+)?( ?cm)?$/i.test(v)?parseFloat(v.replace(',','.')):NaN}
/* talla que la persona ya eligió de cada prenda: se recuerda solo mientras dure la visita */
var TS={};try{TS=JSON.parse(sessionStorage.getItem('nativa-tallas'))||{}}catch(e){}
function tallaDe(x){return x.stock[TS[x.id]]>0?TS[x.id]:''}
function eligeT(id,t){TS[id]=t;try{sessionStorage.setItem('nativa-tallas',JSON.stringify(TS))}catch(e){}document.querySelectorAll('[data-ls]').forEach(function(s){if(s.dataset.ls===String(id)){s.value=t;if(t)s.removeAttribute('aria-invalid')}})}
/* cómo se llama la prenda en una frase: ['una','esta','casaca'] */
function cosa(x){var m=norm(x.n).split(' ')[0],F=['casaca','chompa','polera','camisa','blusa'],M={poleron:'polerón',polo:'polo',conjunto:'conjunto',pantalon:'pantalón',jean:'jean',jogger:'jogger'};return F.indexOf(m)>-1?['una','esta',m]:M[m]?['un','este',M[m]]:['una','esta','prenda']}
function reduceM(){return matchMedia('(prefers-reduced-motion:reduce)').matches}

/* ===== 5. FOTOS ===== */
var S_CARD='(max-width:800px) 50vw,25vw',S_GAL='(max-width:800px) 100vw,33vw',S_DET='(max-width:800px) 100vw,66vw',S_MINI='88px',S_1='(max-width:800px) 62vw,33vw' /* primera foto de la prenda: un tamaño menos en celular, para que salga antes */;
function juego(n,ws){return ws.map(function(w){return '/fotos/'+n+'-'+w+'.avif '+w+'w'}).join(',')}
function pic(n,ws,we,alto,sz,alt,ex,mas){var w=ws[ws.length-1];return '<picture>'+(mas||'')+'<source type="image/avif" srcset="'+juego(n,ws)+'" sizes="'+sz+'"><img src="/fotos/'+n+'-'+we+'.webp" width="'+w+'" height="'+Math.round(w*alto)+'" alt="'+esc(alt||'')+'" '+(ex||'loading="lazy" decoding="async"')+'></picture>'}
function sola(x,sz,alt,ex){return x.k?pic(x.k,sz==='88px'?[270]:[270,420,640,960,1280,x.an],640,4/3,sz,alt,ex):'<picture><img src="'+esc(fotoHoja(x.foto,sz==='88px'?300:1200))+'" width="3" height="4" alt="'+esc(alt||'')+'" '+(ex||'loading="lazy" decoding="async"')+'></picture>'}
function puesta(x,sz,alt,ex){return pic(x.k+'-p',[420,640].filter(function(w){return w<x.pu}).concat(x.pu),x.pu,4/3,sz,alt,ex)}
function cerca(x){return pic(x.k+'-d',[960,1400],1400,933/1400,S_DET,x.n+', detalle de cerca','','<source media="(max-width:800px)" type="image/avif" srcset="/fotos/'+x.k+'-dm-700.avif"><source media="(max-width:800px)" type="image/webp" srcset="/fotos/'+x.k+'-dm-700.webp">')}
/* c2 es más alta y más angosta que las otras */
function campana(n,sz,alt,ex){return n==='c2'?pic(n,[480,720,1080,1449],1080,2576/1449,sz,alt,ex):pic(n,[480,720,1080,1752],1080,4/3,sz,alt,ex)}
function fotoHoja(s,w){return String(s).indexOf('drive:')===0?'https://lh3.googleusercontent.com/d/'+s.slice(6)+'=w'+w:/^https?:/.test(s)?s:'/'+String(s).replace(/^\//,'')}
/* foto que no carga: primero prueba la copia WebP; si tampoco, queda un cuadro gris con el nombre */
function sinFoto(i){var p=i.parentNode,ss=p&&p.tagName==='PICTURE'?p.querySelectorAll('source'):[];
if(ss.length&&!i._r){i._r=1;ss.forEach(function(s){if(s.type==='image/avif')s.remove()});return}
var fo=i.closest('.fo'),s=document.createElement('span');if(fo&&p!==fo.firstElementChild){p.remove();return}
var t=i.alt||(fo?fo.getAttribute('data-n'):'')||'';s.className='nf';s.textContent=t;if(i.alt){s.setAttribute('role','img');s.setAttribute('aria-label',t)}(p&&p.tagName==='PICTURE'?p:i).replaceWith(s)}
document.addEventListener('error',function(e){if(e.target&&e.target.tagName==='IMG')sinFoto(e.target)},true);
document.querySelectorAll('img').forEach(function(i){if(i.complete&&i.currentSrc&&!i.naturalWidth)sinFoto(i)});

/* las fotos se piden dos pantallas antes de llegar a ellas, para que nadie vea cuadros vacíos */
var CERCA=window.IntersectionObserver&&new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.loading='eager';CERCA.unobserve(e.target)}})},{rootMargin:'200% 0px'});
function adelanta(c){if(CERCA){var mira=function(){c.querySelectorAll('img[loading=lazy]').forEach(function(i){CERCA.observe(i)})};if(document.readyState==='complete')mira();else addEventListener('load',mira)} /* primero la foto que se ve */
var g=c.querySelector('.ga img');if(g){var va=function(){c.querySelectorAll('.ga img').forEach(function(i){i.loading='eager'})};if(g.complete)va();else g.addEventListener('load',va)}}

/* ===== 6. PIEZAS ===== */
var V=$('V');
function precio(x){return (x.o>x.p?'<s><span class="sr">Antes </span>'+soles(x.o)+'</s>':'')+soles(x.p)}
/* tallas que quedan, tal como están en la hoja */
function quedan(x){return x.tallas.filter(function(t){return x.stock[t]>0})}
function tallasTxt(x){var a=quedan(x);return !a.length?'Agotada':x.tallas.length===1?(a[0]==='Única'?'Talla única':'Talla '+a[0]):a.length===1?'Solo queda '+a[0]:'Tallas '+a.join(', ')}
/* pp: la foto puesta va primero (solo en el catálogo y solo las de PUESTA_1).
   mo: el + lleva cuadro blanco, porque se ve la foto con modelo o una foto de la hoja, de fondo desconocido */
function card(x,sz,pp){var n=esc(x.n),z=typeof sz==='string'?sz:S_CARD,s=sola(x,z),p=x.pu&&PUESTA_NO.indexOf(x.id)<0?puesta(x,z):'',m=p&&pp&&PUESTA_1.indexOf(x.id)>-1;
return '<article class="ca"><div class="fw"><span class="fo'+(m||!x.k?' mo':'')+'" data-n="'+n+'">'+(m?p+s:s+p)+'</span>'+(total(x)?'<button type="button" class="ma" data-ab="'+esc(x.id)+'" aria-label="Elegir talla de '+n+'">+</button>':'')+'</div><div class="da"><h3><a href="'+esc(x.url)+'">'+n+'</a></h3><span class="pc">'+precio(x)+'</span><span class="ts">'+tallasTxt(x)+'</span></div></article>'}
/* si falta una prenda de la fila, entra otra del mismo tipo para que no quede un hueco */
function enFila(ids){var r=ids.filter(function(i){return hay(byId(i))});
return ids.map(function(i){var x=byId(i);if(hay(x))return x;var tt=(FOTOS[i]||[])[3],ts=ids.map(function(j){return (FOTOS[j]||[])[3]}),l=P.filter(function(y){return hay(y)&&r.indexOf(y.id)<0}),
y=l.find(function(z){return z.tt===tt})||l.find(function(z){return ts.indexOf(z.tt)>-1})||l[0];if(y){r.push(y.id);return y}return vis(x)?x:null}).filter(Boolean)}
function fila(t,ids,v,url){var a=enFila(ids);return a.length?'<section class="se"><div class="ti"><h2 class="t">'+t+'</h2><a class="u" href="'+url+'">'+v+'</a></div><div class="gr">'+a.map(function(x){return card(x)}).join('')+'</div></section>':''}
var PREGUNTAS=[
['¿Cómo pago?','Yape, Plin o efectivo, después de confirmar el stock por WhatsApp.'],
['¿Cuánto cuesta el envío?','Depende de tu ciudad. Te damos el costo antes de que pagues. Enviamos por Shalom u Olva.'],
['¿Cuándo llega?','Depende de tu ciudad. Te decimos el plazo por WhatsApp, antes de que pagues.'],
['¿Y si no me queda?','Tienes siete días para cambiar la talla.'],
['¿Dónde están?','Nativa es una demostración y no tiene local. En tu página van tu dirección, tu mapa y tu horario.']];
var SERV='<section class="fq" id="ayuda"><h2 tabindex="-1">Antes de pedir</h2><div>'+PREGUNTAS.map(function(q){return '<div><h3>'+q[0]+'</h3><p>'+q[1]+'</p></div>'}).join('')+'</div></section>';
function ordenaT(ts){var O=['XS','S','M','L','XL','XXL'];return ts.sort(function(a,b){var i=O.indexOf(a),j=O.indexOf(b);return (i<0?99:i)-(j<0?99:j)||String(a).localeCompare(b,'es',{numeric:true})})}
function di(t){$('av').textContent='';setTimeout(function(){$('av').textContent=t},50)}

/* ===== 7. VISTAS =====
   E guarda lo que la persona dejó puesto en cada vista: altura, tipo, talla, medida. Vuelve igual con el botón atrás. */
var E={};
function minus(s){return s.charAt(0).toLowerCase()+s.slice(1)}
function nombres(a){return a.map(function(x,i){return i?minus(x.n):x.n}).join(', ').replace(/, ([^,]*)$/,' y $1')}
function fotoLook(i,sz){var f=FOTO_LOOK[i];return campana(f[0],sz,f[1],'loading="lazy" decoding="async"'+(f[2]?' style="object-position:'+f[2]+'"':''))}
/* foto de un look en el inicio: el botón abre sus tallas ahí mismo */
function par(i){var a=LOOKS[i].map(byId).filter(hay),ab=!!(E.o&&E.o[i]);if(!a.length)return '';
return '<figure>'+fotoLook(i,'(max-width:800px) 100vw,50vw')+'<figcaption><div class="fc"><span>'+esc(nombres(a))+'</span><button type="button" class="u" data-ab2="'+i+'" aria-expanded="'+ab+'" aria-controls="par'+i+'">'+(a.length===1?'Elegir talla':'Llevar los '+(a.length===2?'dos':a.length)+', '+soles(sumaDe(a)))+'</button></div><div class="ck" id="par'+i+'"'+(ab?'':' hidden')+'>'+lote(LOOKS[i])+'</div></figcaption></figure>'}
function inicio(){if(!$('R'))V.innerHTML=CASA;
$('F').innerHTML=fila('Para el frío',FILAS.frio,'Ver casacas y chompas','#tienda/casacas-y-chompas');
$('K').innerHTML=lote(LOOKS[0]);$('K').hidden=!$('K').innerHTML;
$('R').innerHTML=fila('Para todos los días',FILAS.diario,'Ver toda la ropa','#tienda')+'<section class="do" aria-label="Looks">'+par(1)+par(2)+'</section>'+SERV}

function slug(s){return norm(s).replace(/ /g,'-')}
function lista(a,u){return a.length<2?a.join(''):a.slice(0,-1).join(', ')+' '+u+' '+a[a.length-1]}
/* s: sección. falta: se llegó por una prenda que ya no está. tipo: lo que va después de la barra en #mujer/chompas */
function tienda(s,falta,tipo){var n={M:'Mujer',H:'Hombre'}[s]||'Toda la ropa',xs=P.filter(function(x){return vis(x)&&(!s||x.s.indexOf(s)>-1)}),zs=[];
xs.forEach(function(x){x.tallas.forEach(function(t){if(zs.indexOf(t)<0)zs.push(t)})});ordenaT(zs);
/* un tipo con una sola prenda no se ofrece */
var ts=TIPOS.filter(function(t){return xs.filter(function(x){return x.tt===t}).length>1}),cs=COLORES.filter(function(c){return xs.some(function(x){return esColor(x,c)})});
if(!E.t)E.t=TIPOS.filter(function(t){return (tipo||'').split('-y-').indexOf(slug(t))>-1||slug(t)===tipo});
E.t=E.t.filter(function(t){return ts.indexOf(t)>-1});E.z=(E.z||[]).filter(function(z){return zs.indexOf(z)>-1});E.c=(E.c||[]).filter(function(c){return cs.some(function(d){return d[0]===c})});E.or=E.or||'';
var bz=function(id,t,c,l){return l.length?'<div role="group" aria-labelledby="'+id+'"><h2 id="'+id+'"><span class="solo-d">'+t+'</span><span class="solo-m">'+c+'</span></h2><div class="kb">'+l.map(function(z){return '<button type="button" data-z="'+esc(z)+'">'+esc(z)+'</button>'}).join('')+'</div></div>':''},nu=function(z){return /^\d/.test(z)};
V.innerHTML='<section class="kt'+(E.ab?' abre':'')+'"><div class="ka"><h1 class="th" tabindex="-1">'+n+'</h1>'+(falta?'<p class="nt">Esa prenda no está disponible ahora. Mira las demás.</p>':'')+
'<div class="ky" role="group" aria-label="Tipo de prenda"><button type="button" data-ti="">Todo</button>'+ts.map(function(t){return '<button type="button" data-ti="'+t+'">'+t+'</button>'}).join('')+'</div>'+
'<div class="kz">'+bz('zl','Talla en letra','Letra',zs.filter(function(z){return !nu(z)}))+bz('zn','Talla en número','Número',zs.filter(nu))+'</div>'+
'<div class="kc" id="kc" role="group" aria-labelledby="zc"><h2 id="zc">Color</h2><div>'+cs.map(function(c){return '<label><input type="checkbox" data-co="'+c[0]+'"'+(E.c.indexOf(c[0])>-1?' checked':'')+'><i style="background:'+c[1]+'"></i><span>'+c[0]+'</span></label>'}).join('')+'</div></div></div>'+
'<div class="km"><div class="kh"><p id="kn" role="status"></p><button type="button" class="u solo-m" id="ko" aria-expanded="'+!!E.ab+'" aria-controls="kc"></button><label class="kr">Ordenar <select id="or">'+[['','Orden de la tienda'],['a','Precio, de menor a mayor'],['b','Precio, de mayor a menor']].map(function(o){return '<option value="'+o[0]+'"'+(o[0]===E.or?' selected':'')+'>'+o[1]+'</option>'}).join('')+'</select></label></div><h2 class="sr">Prendas</h2><div class="gr" id="G"></div><div class="kv" id="kv"></div></div></section>';
function u(){var r=xs.filter(function(x){return (!E.t.length||E.t.indexOf(x.tt)>-1)&&(!E.z.length||E.z.some(function(z){return x.stock[z]>0}))&&(!E.c.length||cs.some(function(c){return E.c.indexOf(c[0])>-1&&esColor(x,c)}))});
if(E.or)r=r.slice().sort(function(a,b){return E.or==='a'?a.p-b.p:b.p-a.p});
var hf=E.t.length||E.z.length||E.c.length,q=E.mas?0:Math.max(0,r.length-PAGINA),k=E.c.length+(E.or?1:0);
$('G').innerHTML=(q?r.slice(0,PAGINA):r).map(function(x){return card(x,'(max-width:800px) 50vw,21vw',1)}).join('')||'<div class="no"><p>'+(xs.length&&hf?'No queda ninguna prenda con esos filtros.':'Estamos renovando el catálogo. Escríbenos por WhatsApp y te contamos qué hay.')+'</p>'+(hf?'<button type="button" class="bt c" id="lim">Quitar los filtros</button>':'')+'</div>';
$('kv').innerHTML=q?'<button type="button" class="bt c" id="mas">'+(q===1?'Ver la que falta':'Ver las '+q+' que faltan')+'</button>':'';
$('kn').textContent=r.length+(r.length===1?' prenda':' prendas')+(E.z.length?' en '+lista(ordenaT(E.z.slice()),'o'):'')+(E.c.length?(E.z.length?', ':' ')+'de color '+lista(E.c.map(minus),'o'):'');
$('ko').textContent='Color y orden'+(k?' ('+k+')':'');adelanta($('G'));
V.querySelectorAll('[data-ti]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.ti?E.t.indexOf(b.dataset.ti)>-1:!E.t.length)});V.querySelectorAll('[data-z]').forEach(function(b){b.setAttribute('aria-pressed',E.z.indexOf(b.dataset.z)>-1)});
if($('lim'))$('lim').onclick=function(){E.t=[];E.z=[];E.c=[];V.querySelectorAll('[data-co]').forEach(function(i){i.checked=false});dir();u();V.querySelector('h1').focus({preventScroll:true})};
if($('mas'))$('mas').onclick=function(){E.mas=1;u();V.querySelectorAll('#G h3 a')[PAGINA].focus({preventScroll:true})}}
/* el enlace de arriba sigue al tipo elegido, para poder compartirlo */
function dir(){try{history.replaceState(history.state,'','#'+({M:'mujer',H:'hombre'}[s]||'tienda')+(E.t.length?'/'+E.t.map(slug).join('-y-'):''))}catch(e){}}
function pon(a,v){var i=a.indexOf(v);if(i<0)a.push(v);else a.splice(i,1)}
V.querySelectorAll('[data-ti]').forEach(function(b){b.onclick=function(){E.t=b.dataset.ti?[b.dataset.ti]:[];dir();u()}});
V.querySelectorAll('[data-z]').forEach(function(b){b.onclick=function(){pon(E.z,b.dataset.z);u()}});
V.querySelectorAll('[data-co]').forEach(function(i){i.onchange=function(){pon(E.c,i.dataset.co);u()}});
$('or').onchange=function(){E.or=this.value;u()};
$('ko').onclick=function(){E.ab=!E.ab;this.setAttribute('aria-expanded',E.ab);V.querySelector('.kt').classList.toggle('abre',E.ab)};u();
var ky=V.querySelector('.ky'),el=ky.querySelector('[aria-pressed=true]');if(el)ky.scrollLeft=el.offsetLeft-ky.offsetLeft-16}
function esColor(x,c){return c[2].test(norm(x.color||x.n))}

/* todos los looks con el mismo formato: foto, prendas, tallas y un botón. Si a un look le queda una sola prenda, no sale */
function looks(){V.innerHTML='<section class="vl"><h1 class="th" tabindex="-1">Looks</h1><div class="lg">'+LOOKS.map(function(l,i){var a=l.map(byId).filter(hay);return a.length>1?'<figure>'+fotoLook(i,'(max-width:800px) 100vw,33vw')+'<figcaption class="ck"><h2 class="sr">'+esc(nombres(a))+'</h2>'+lote(l)+'</figcaption></figure>':''}).join('')+'</div></section>'}

/* ----- varias prendas con su talla y un solo botón ----- */
function sumaDe(a){return a.reduce(function(s,x){return s+x.p},0)}
function textoLote(a){return 'Agregar '+(['','a la bolsa','las dos','las tres','las cuatro'][a.length]||'las '+a.length)+', '+soles(sumaDe(a))}
/* ids: prendas que se llevan. fijo: la prenda de la página, que ya tiene sus tallas arriba. Lo agotado sale solo de la lista */
function lote(ids,o){o=o||{};var a=ids.map(byId).filter(hay),l=a.filter(function(x){return x.id!==o.fijo});if(!l.length)return '';
return '<div class="lk '+(o.cl||'')+'" data-lote="'+esc(a.map(function(x){return x.id}).join('|'))+'">'+(o.t?'<h2>'+o.t+'</h2>':'')+'<ul>'+l.map(function(x){var n=esc(x.n),z=tallaDe(x);return '<li>'+sola(x,S_MINI)+'<a href="'+esc(x.url)+'"><span>'+n+'</span><span>'+soles(x.p)+'</span></a><label>Talla <select data-ls="'+esc(x.id)+'" aria-label="Talla de '+n+'"><option value="">Elige</option>'+x.tallas.filter(function(t){return x.stock[t]>0}).map(function(t){return '<option'+(t===z?' selected':'')+'>'+esc(t)+'</option>'}).join('')+'</select></label></li>'}).join('')+'</ul><div class="lb"><button type="button" class="bt'+(o.c?' c':'')+'" data-lleva>'+textoLote(a)+'</button><p class="er" role="alert"></p></div></div>'}
function llevaLote(b){var d=b.closest('[data-lote]'),a=d.dataset.lote.split('|').map(byId).filter(hay),f=a.filter(function(x){return !tallaDe(x)}),ss=[].slice.call(d.querySelectorAll('select')),er=d.querySelector('.er');
er.textContent='';ss.forEach(function(s){if(s.value)s.removeAttribute('aria-invalid');else s.setAttribute('aria-invalid','true')});
if(!f.length){if(a.length)meteVarias(a.map(function(x){return [x,tallaDe(x)]}));return}
er.textContent='Falta elegir la talla: '+f.map(function(x){return x.n}).join(', ')+'.';
var s=ss.find(function(s){return s.dataset.ls===String(f[0].id)});if(s)s.focus();else faltaT()}
/* lleva a la persona a las tallas de la página de la prenda */
function faltaT(){$('er').textContent='Falta elegir la talla.';var b=V.querySelector('.tl button:not(:disabled)');$('tl').scrollIntoView({block:'center',behavior:reduceM()?'auto':'smooth'});b.focus({preventScroll:true})}

function combina(x){var l=LOOKS.find(function(a){return a.indexOf(x.id)>-1&&a.some(function(i){return i!==x.id&&hay(byId(i))})});if(l&&hay(x))return ['Completa el look',l];
var a=(l||COMBINA[x.id]||[]).filter(function(i){return i!==x.id&&hay(byId(i))});if(!a.length)a=P.filter(function(y){return hay(y)&&y.id!==x.id&&(y.tt==='Pantalones')!==(x.tt==='Pantalones')&&(x.s==='MH'||y.s.indexOf(x.s)>-1)}).slice(0,1).map(function(y){return y.id});
return ['Combina con',[x.id].concat(a)]}
/* cuatro prendas de otro tipo y de la misma sección, una de cada tipo por turno */
function tambien(x,fuera){var va=function(y){return hay(y)&&fuera.indexOf(y.id)<0&&y.id!==x.id},r=(TAMBIEN[x.id]||[]).map(byId).filter(va),conj=x.tt==='Conjuntos',g={};
P.forEach(function(y){if(va(y)&&r.indexOf(y)<0&&y.tt!==x.tt&&y.tt!=='Conjuntos'&&!(conj&&/Pantalones|Chompas/.test(y.tt))&&(x.s==='MH'||y.s.indexOf(x.s)>-1))(g[y.tt]=g[y.tt]||[]).push(y)});
for(var k=Object.keys(g),i=0;r.length<4&&k.some(function(j){return g[j].length});i++){var y=g[k[i%k.length]].shift();if(y)r.push(y)}return r.slice(0,4)}

function prenda(x){var n=esc(x.n),pa=esPant(x),out=!total(x),ms=x.tallas.filter(function(t){return med(x,t)}),co=combina(x),cs=cosa(x),en=ENTERA[x.id];
var im=[],pri='fetchpriority="high"',fs=function(ex){return '<span class="so" style="display:contents">'+sola(x,ex?S_1:S_GAL,x.n+', de frente',ex)+'</span>'},fp=function(ex){return puesta(x,ex?S_1:S_GAL,x.n+', con la prenda puesta',ex)};
if(x.pu&&PUESTA_NO.indexOf(x.id)<0)im.push(fp(pri),fs());else{im.push(fs(pri));if(x.pu)im.push(fp())}
if(x.k)im.push(im.length===2&&!en?'<span class="an2" style="display:contents">'+cerca(x)+'</span>':'<picture><source type="image/avif" srcset="/fotos/'+x.k+'-dm-700.avif"><img src="/fotos/'+x.k+'-dm-700.webp" width="700" height="933" alt="'+n+', detalle de cerca" loading="lazy" decoding="async"></picture>');
if(en)im.push(campana(en[0],S_GAL,en[1],'loading="lazy" decoding="async"'+(en[2]?' style="object-position:'+en[2]+'"':'')));
var ta=tambien(x,co[1]);
V.innerHTML='<section class="pr"><div class="gw"><div class="ga" role="group" aria-label="Fotos de '+n+'">'+im.join('')+'</div>'+(im.length>1?'<p class="nu" aria-hidden="true"><span id="nu">1</span> de '+im.length+'</p>':'')+'</div><div class="pi"><div><h1 tabindex="-1">'+n+'</h1><p class="pc">'+precio(x)+'</p></div>'+(x.desc?'<p>'+esc(x.desc)+'</p>':'')+
'<div id="tl"><div class="tl" role="group" aria-label="Talla">'+x.tallas.map(function(t){var o=!(x.stock[t]>0);return '<button type="button" data-s="'+esc(t)+'" aria-pressed="false"'+(o?' disabled aria-label="Talla '+esc(t)+', agotada"':' aria-label="Talla '+esc(t)+'"')+'>'+esc(t)+(o?'<br>agotada':'')+'</button>'}).join('')+'</div><p class="er" id="er" role="alert"></p></div>'+
(ms.length?'<div class="cp"><label for="mi"><span>'+(pa?'Mide de lado a lado la cintura de un pantalón que te quede bien':'Mide de axila a axila '+(cs[2]==='conjunto'?'un polerón':cs[0]+' '+cs[2])+' que te quede bien')+'</span><span><input id="mi" inputmode="decimal" maxlength="6" autocomplete="off" placeholder="'+(pa?40:56)+'"> cm</span></label><p id="mr" role="status"></p><details'+(E.d?' open':'')+' id="dt"><summary>Ver la tabla de medidas</summary><table><thead><tr><th scope="col">Talla</th>'+(pa?['Cintura','Cadera','Largo']:['Ancho','Largo','Manga']).map(function(t){return '<th scope="col">'+t+'</th>'}).join('')+'</tr></thead><tbody>'+ms.map(function(t){return '<tr><th scope="row">'+esc(t)+'</th>'+med(x,t).map(function(v){return '<td>'+cm(v)+' cm</td>'}).join('')+'</tr>'}).join('')+'</tbody></table></details></div>':'<div class="cp">¿No sabes tu talla? Escríbenos por WhatsApp con la medida de una prenda que te quede bien y te decimos cuál pedir.</div>')+
'<div class="cb">'+(out?'<a class="bt" target="_blank" rel="noopener" href="'+esc(enlaceWA('Hola, avísenme cuando vuelva '+(cs[0]==='un'?'el ':'la ')+x.n+' ('+x.cod+'), por favor.\n\n'+PIE))+'">Avísenme cuando vuelva</a>':'<button type="button" class="bt" id="ag"></button>')+'</div>'+
'<dl class="dl"><div><dt>Envío</dt><dd>Shalom u Olva, a todo el Perú. Te damos el costo y el plazo antes de que pagues.</dd></div><div><dt>Cambio</dt><dd>Siete días si la talla no te queda.</dd></div><div><dt>Pago</dt><dd>Yape, Plin o efectivo, con el stock confirmado.</dd></div>'+(x.mat?'<div><dt>Material</dt><dd>'+esc(x.mat)+'. '+esc(x.cui)+'</dd></div>':'')+'</dl>'+
lote(co[1],{fijo:x.id,t:co[0],c:1})+'</div></section>'+(ta.length?'<section class="ot"><div class="ti"><h2 class="t">También van con '+cs[1]+' '+cs[2]+'</h2></div><div class="gr">'+ta.map(function(y){return card(y)}).join('')+'</div></section>':'');
var ga=V.querySelector('.ga');if(ga.scrollWidth>ga.clientWidth+4)ga.tabIndex=0;ga.addEventListener('scroll',function(){if($('nu'))$('nu').textContent=Math.round(ga.scrollLeft/ga.clientWidth)+1},{passive:true});
function pinta(){var t=tallaDe(x);if(t)$('er').textContent='';V.querySelectorAll('[data-s]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.s===t)});if($('ag'))$('ag').innerHTML=t?'Agregar talla '+esc(t)+', '+soles(x.p):'<span class="solo-m">Elegir talla</span><span class="solo-d">Agregar a la bolsa, '+soles(x.p)+'</span>'}
function el(t){eligeT(x.id,t);pinta()}
V.querySelectorAll('[data-s]').forEach(function(b){b.onclick=function(){el(b.dataset.s)}});
if($('ag'))$('ag').onclick=function(){var t=tallaDe(x);if(t)mete(x,t);else faltaT()};
if($('dt'))$('dt').ontoggle=function(){E.d=this.open};
/* comparador: dice qué talla se parece más a la prenda que la persona midió */
var tarda=0;
function compara(marca){var i=$('mi'),mr=$('mr'),v=lee(i.value);E.m=i.value;
if(!i.value.trim()){mr.textContent='';return}clearTimeout(tarda);
if(isNaN(v)){mr.textContent='Escribe solo el número, por ejemplo '+i.placeholder+'.';return}
/* con el primer dígito de «56» todavía no se avisa: se espera a que la persona termine de escribir */
if(v<20){var corta=function(){mr.textContent='Esa medida es muy corta. Revísala: va en centímetros y de lado a lado.'};mr.textContent='';if(marca===1)tarda=setTimeout(corta,900);else corta();return}
var an=ms.map(function(t){return med(x,t)[0]}),mx=Math.max.apply(0,an),mn=Math.min.apply(0,an);
if(v>90||v>mx+4&&v/2>=mn-4&&v/2<=mx+4){mr.textContent='Parece el contorno completo. Estira la prenda y mídela de lado a lado: sale más o menos la mitad.';return}
var c=ms.map(function(t){return [t,med(x,t)[0]-v]}).sort(function(a,b){return Math.abs(a[1])-Math.abs(b[1])})[0],d=c[1],k=Math.abs(d);
if(k>4){mr.textContent=(d>0?'Tu prenda es más angosta que nuestra talla más chica':'Tu prenda es más ancha que nuestra talla más grande')+'. Escríbenos antes de pedir.';return}
var hy=x.stock[c[0]]>0;mr.innerHTML='La más parecida es la <b style="font-weight:600">talla '+esc(c[0])+'</b>'+(k<.3?', casi igual a la tuya':', '+cm(k)+' cm más '+(d>0?'ancha':'angosta')+' que la tuya')+'.'+(hy?'':' Ahora está agotada.');if(marca&&hy)el(c[0])}
if(ms.length){$('mi').value=E.m||'';if(E.m)compara();$('mi').oninput=function(){compara(1)};$('mi').onchange=function(){compara(2)}}
pinta()}

/* ===== 8. ENLACES, BOTÓN ATRÁS Y TÍTULO =====
   #p-negra abre una prenda; también sirven #NAT-002 y los enlaces de las versiones anteriores (#catalogo). */
var MEM={},vid='',leida=false;try{MEM=JSON.parse(sessionStorage.getItem('nativa-vistas-2'))||{}}catch(e){}
try{history.scrollRestoration='manual'}catch(e){}
function ruta(){var h='';try{h=decodeURIComponent(location.hash.slice(1)).trim()}catch(e){}var l=h.toLowerCase();
var d=l.match(/^(mujer|hombre|tienda|catalogo)(?:\/(.*))?$/);if(l==='looks')return ['looks'];if(d)return ['tienda',{mujer:'M',hombre:'H'}[d[1]]||'',0,d[2]||''];
var m=l.match(/^p-(.+)$/)||l.match(/^(nat-?\d+)$/);if(!m)return ['inicio',l];
var x=P.find(function(y){return y.k===m[1]||String(y.cod).toLowerCase()===m[1]||(y.id<19&&m[1]===String(y.id))});return vis(x)?['prenda',x]:['tienda','',leida]}
function dibuja(){var r=ruta(),t='Nativa, ropa para mujer y hombre en Huánuco (demo)';
if(r[0]==='prenda'){prenda(r[1]);t=r[1].n+' en Nativa'}else if(r[0]==='tienda'){tienda(r[1],r[2],r[3]);t=({M:'Ropa de mujer',H:'Ropa de hombre'}[r[1]]||'Toda la ropa')+' en Nativa'}else if(r[0]==='looks'){looks();t='Looks en Nativa'}else inicio();adelanta(V);document.title=t;
var nv=r[0]==='tienda'?{M:'#mujer',H:'#hombre'}[r[1]]:r[0]==='looks'?'#looks':'';document.querySelectorAll('.nv a').forEach(function(a){if(a.getAttribute('href')===nv)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});return r}
/* cada página del historial tiene su número, y con él se recuerda dónde estaba la persona */
function entra(primera){var s=history.state,vuelve=!!(s&&s.v&&MEM[s.v]);vid=s&&s.v||Date.now().toString(36)+Math.random().toString(36).slice(2,6);if(!(s&&s.v))try{history.replaceState({v:vid},'')}catch(e){}
E=MEM[vid]=MEM[vid]||{};var y=E.y||0,r=dibuja();scrollTo(0,vuelve?y:0);if(r[1]==='wa'&&!vuelve)$('wa').scrollIntoView({block:'center'});if(r[1]==='ayuda'&&!vuelve)$('ayuda').scrollIntoView();
if(!primera){var f=vuelve&&E.f&&[].find.call(V.querySelectorAll('a[href]:not([tabindex])'),function(a){return a.getAttribute('href')===E.f});(f||r[1]==='ayuda'&&!vuelve&&V.querySelector('#ayuda h2')||V.querySelector('h1')).focus({preventScroll:true})}}
addEventListener('scroll',function(){E.y=scrollY},{passive:true});
addEventListener('pagehide',function(){try{var k=Object.keys(MEM).slice(-40),o={};k.forEach(function(i){o[i]=MEM[i]});sessionStorage.setItem('nativa-vistas-2',JSON.stringify(o))}catch(e){}});
addEventListener('hashchange',function(){if(document.startViewTransition&&!reduceM()&&document.visibilityState==='visible')document.startViewTransition(function(){entra()});else entra()});
/* vuelve a pintar la misma vista cuando cambia la hoja, sin mover a la persona ni quitarle el foco */
function repinta(){var a=document.activeElement,y=scrollY,k='';if(a&&V.contains(a)){k=a.id?'#'+a.id:'h1';['s','ab','ti','z','co','ls','ab2'].forEach(function(d){if(a.dataset[d]!=null)k='[data-'+d+'="'+CSS.escape(a.dataset[d])+'"]'});if(k==='h1'&&a.getAttribute('href'))k='a[href="'+CSS.escape(a.getAttribute('href'))+'"]'}
dibuja();scrollTo(0,y);if(k){var n=V.querySelector(k)||V.querySelector('h1');n.focus({preventScroll:true})}}

/* ===== 9. BOLSA: se guarda en este navegador (solo prendas, tallas y cantidades; nada de la persona) ===== */
function guardaBolsa(){try{localStorage.setItem(BOL,JSON.stringify(cart))}catch(e){}}
function traeBolsa(){try{var r=JSON.parse(localStorage.getItem(BOL));cart=(Array.isArray(r)?r:[]).filter(function(c){return c&&c.id&&typeof c.n==='string'&&c.p>0&&c.q>0&&c.t}).slice(0,60).map(function(c){return {id:c.id,n:c.n,cod:String(c.cod||''),p:+c.p,t:String(c.t),q:Math.min(20,Math.floor(c.q)||1)}}).reduce(function(a,c){var y=a.find(function(d){return d.id===c.id&&d.t===c.t});if(y)y.q=Math.min(20,y.q+c.q);else a.push(c);return a},[])}catch(e){cart=[]}}
var MAX='Para más de 20 unidades, escríbenos por WhatsApp.';
function meteVarias(l){cartAviso='';l.forEach(function(d){var x=d[0],t=d[1],c=cart.find(function(c){return c.id===x.id&&c.t===t});if(c){if(c.q<20)c.q++;else cartAviso=MAX}else cart.push({id:x.id,n:x.n,cod:x.cod,p:x.p,t:t,q:1})});
render();abre();$('bv').textContent=cartAviso||(l.length>1?l.length+' prendas nuevas en tu bolsa':l[0][0].n+', talla '+l[0][1]+', en tu bolsa')}
function mete(x,t){eligeT(x.id,t);meteVarias([[x,t]])}
/* el número sale del enlace de WhatsApp del pie de index.html: se cambia solo ahí */
var ciudad=''; /* solo vive en la memoria de esta página: va en el mensaje y no se guarda */
var WA=($('wa').href.match(/wa\.me\/(\d{9,15})/)||[])[1],PIE='(Mensaje enviado desde la demo de nuByte)',waFin=0;
function enlaceWA(m){return 'https://wa.me/'+WA+'?text='+encodeURIComponent(m)}
function suma(){return cart.reduce(function(a,c){return a+c.p*c.q},0)}
function mensaje(){return 'Hola, quiero pedir en Nativa:\n'+cart.map(function(c){return '- '+(c.q>1?c.q+' x ':'')+c.n+' ('+c.cod+'), talla '+c.t+', '+soles(c.p*c.q)}).join('\n')+'\nTotal sin envío: '+soles(suma())+(ciudad.trim()?'\nCiudad de envío: '+ciudad.trim().replace(/\s+/g,' '):'')+'\n¿Hay stock?\n\n'+PIE}
function render(nog){if(!nog)guardaBolsa();$('bb').textContent='Bolsa ('+cart.reduce(function(a,c){return a+c.q},0)+')';
var av=cartAviso?'<li class="uno er">'+esc(cartAviso)+'</li>':'';
$('bl').innerHTML=av+(cart.length?cart.map(function(c,i){var n=esc(c.n),x=byId(c.id),ts=x?x.tallas.filter(function(t){return x.stock[t]>0||t===c.t}):[c.t];
return '<li>'+(vis(x)?sola(x,'88px'):'<span class="nf"></span>')+'<div>'+n+'<br>'+(ts.length>1?'<label>Talla <select data-ta="'+i+'">'+ts.map(function(t){return '<option'+(t===c.t?' selected':'')+'>'+esc(t)+'</option>'}).join('')+'</select></label>':'Talla '+esc(c.t))+'<div class="ct"><button type="button" data-i="'+i+'" data-d="-1" aria-label="Quitar uno de '+n+'">−</button><span><span class="sr">Cantidad: </span>'+c.q+'</span><button type="button" data-i="'+i+'" data-d="1" aria-label="Agregar uno de '+n+'">+</button><button type="button" class="u" data-i="'+i+'" data-d="0" aria-label="Quitar '+n+', talla '+esc(c.t)+'">Quitar</button></div></div><span>'+soles(c.p*c.q)+'</span></li>'}).join(''):'<li class="uno">Todavía no agregas nada.</li>');
$('bp').innerHTML=cart.length?'<label class="ci" for="ci">¿A qué ciudad enviamos? <span>Opcional</span></label><input id="ci" maxlength="60" autocomplete="off" value="'+esc(ciudad)+'"><p><span>Total sin envío</span><span>'+soles(suma())+'</span></p><a class="bt" id="send" target="_blank" rel="noopener" href="'+esc(enlaceWA(mensaje()))+'">Pedir por WhatsApp</a><small>'+(sinHoja?'No pudimos comprobar los precios de hoy. Te los confirmamos por WhatsApp. ':'')+'Se abre WhatsApp con el pedido ya escrito.</small><a class="u pv" href="/privacidad.html">Privacidad</a>':'<a class="bt" href="#tienda">Ver la ropa</a>'}
/* si la hoja cambió: precio nuevo en la bolsa y fuera lo que ya no está disponible. Devuelve true si algo cambió */
function syncCart(){var fuera=[],cambio=[],a=JSON.stringify(cart);
cart=cart.filter(function(c){var x=byId(c.id);if(!vis(x)||!(x.stock[c.t]>0)){fuera.push(c.n+' (talla '+c.t+')');return false}
if(x.p!==c.p&&cambio.indexOf(x.n)<0)cambio.push(x.n);c.p=x.p;c.n=x.n;c.cod=x.cod;return true});
if(JSON.stringify(cart)===a)return false;
cartAviso=[fuera.length?'Ya no está disponible: '+fuera.join(', ')+'. Lo quitamos de tu bolsa.':'',cambio.length?'Actualizamos el precio de: '+cambio.join(', ')+'.':''].join(' ').trim();
render();if(cartAviso){$('bv').textContent=cartAviso;if(!$('B').open)di(cartAviso)}return true}
/* cambiar la talla en la bolsa; si esa talla ya está, se suman las cantidades */
$('bl').addEventListener('change',function(e){var i=e.target.dataset.ta;if(!i)return;var c=cart[+i],t=e.target.value,x=c&&byId(c.id);if(!c||c.t===t||!x||!(x.stock[t]>0)){render();return}
var y=cart.find(function(d){return d!==c&&d.id===c.id&&d.t===t});cartAviso='';
if(y&&y.q+c.q>20)cartAviso='Juntas pasan de 20 unidades de la talla '+t+'. Baja la cantidad o escríbenos por WhatsApp.';
else if(y){y.q+=c.q;cart.splice(+i,1);cartAviso='Juntamos las dos: ahora llevas '+y.q+' en talla '+t+'.'}else c.t=t;
render();$('bv').textContent=cartAviso||'Talla '+t;var f=$('bl').querySelector('[data-ta="'+cart.indexOf(cart.indexOf(c)>-1?c:y)+'"]');if(f)f.focus()});
$('bl').addEventListener('click',function(e){var b=e.target.closest('button[data-i]');if(!b)return;cartAviso='';var i=+b.dataset.i,d=+b.dataset.d,c=cart[i];if(!c)return;
if(!d)c.q=0;else if(d>0&&c.q>=20)cartAviso=MAX;else c.q+=d;if(c.q<1)cart.splice(i,1);render();$('bv').textContent=cartAviso||(c.q<1?c.n+' ya no está en tu bolsa':'Cantidad: '+c.q);
var n=c.q<1?null:$('bl').querySelector('[data-i="'+i+'"][data-d="'+d+'"]');(n||$('bx')).focus()});
$('bp').addEventListener('input',function(e){if(e.target.id!=='ci')return;ciudad=e.target.value;$('send').href=enlaceWA(mensaje())});
/* último control: si un precio o una talla cambió, se avisa antes de abrir WhatsApp */
$('bp').addEventListener('click',function(e){if(!e.target.closest('#send'))return;if(Date.now()<waFin){e.preventDefault();return}
if(syncCart()){e.preventDefault();$('bl').scrollTop=0;($('send')||$('bx')).focus();return}waFin=Date.now()+2500});
addEventListener('storage',function(e){if(e.key===BOL){traeBolsa();render(1)}});
var volverA=null,abierta=0;
function abre(){var a=document.activeElement;if($('B').open)return;volverA=a&&a.closest&&a.closest('.ta')?a.closest('.fw').querySelector('.ma'):a;$('B').showModal();abierta=Date.now();if(Date.now()-ultimaCarga>6e4)cargarHoja()}
$('B').addEventListener('close',function(){if(volverA&&volverA.isConnected&&volverA!==document.body)volverA.focus({preventScroll:true})});
$('bb').onclick=abre;$('bx').onclick=function(){$('B').close()};$('lb').onclick=function(){$('lr').showModal()};$('lx').onclick=function(){$('lr').close()};
['B','lr'].forEach(function(i){$(i).addEventListener('click',function(e){if(e.target===this&&Date.now()-abierta>500)this.close()})});
$('sa').onclick=function(e){e.preventDefault();V.querySelector('h1').focus()};

/* ===== 10. CLICS DE LAS TARJETAS ===== */
function cierraT(f){document.querySelectorAll('.ta').forEach(function(t){var m=t.parentNode.querySelector('.ma');t.remove();if(f&&m)m.focus()})}
document.addEventListener('click',function(e){var b,c=function(s){return e.target.closest(s)};
if(b=c('[data-lleva]'))llevaLote(b);
if(b=c('[data-ab2]')){var ab=b.getAttribute('aria-expanded')!=='true',q=$(b.getAttribute('aria-controls'));b.setAttribute('aria-expanded',ab);q.hidden=!ab;(E.o=E.o||{})[b.dataset.ab2]=ab;adelanta(q)}
if(b=c('main a[href^="#"]'))E.f=b.getAttribute('href');
if(b=c('[data-t]')){var y=P.find(function(z){return String(z.id)===b.dataset.k});if(vis(y)&&y.stock[b.dataset.t]>0)mete(y,b.dataset.t)}
cierraT();
if(b=c('[data-ab]')){var x=P.find(function(z){return String(z.id)===b.dataset.ab});b.insertAdjacentHTML('afterend','<div class="ta" role="group" aria-label="Talla de '+esc(x.n)+'">'+x.tallas.map(function(t){var o=!(x.stock[t]>0);return '<button type="button" data-k="'+esc(x.id)+'" data-t="'+esc(t)+'"'+(o?' disabled aria-label="Talla '+esc(t)+', agotada"':' aria-label="Agregar talla '+esc(t)+'"')+'>'+esc(t)+'</button>'}).join('')+'</div>');b.nextSibling.querySelector('button:not(:disabled)').focus({preventScroll:true})}
if(c('dialog a[href^="#"]')){volverA=null;$('B').close()}});
document.addEventListener('change',function(e){var s=e.target;if(s.dataset.ls==null)return;eligeT(byId(s.dataset.ls).id,s.value);var er=s.closest('[data-lote]').querySelector('.er');er.textContent=''});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!$('B').open)cierraT(1)});

/* ===== 11. ARRANQUE Y ACTUALIZACIÓN DE LA HOJA ===== */
var ultimaCarga=0,sinHoja=false;
function firma(x){return [x.id,x.n,x.p,x.o,x.s,x.hidden,x.tallas.join(),x.tallas.map(function(t){return x.stock[t]}).join(),x.foto].join('|')}
function aplicar(rows){var antes=P.map(firma).join('~'),n=armar(rows),pend=!leida&&ruta()[0]==='tienda'&&/^#(p-|nat)/i.test(location.hash);leida=true;
if(n.map(firma).join('~')!==antes){P=n;repinta()}else if(pend)repinta();syncCart()}
function cargarHoja(){ultimaCarga=Date.now();var ctl=window.AbortController?new AbortController():null,tm=setTimeout(function(){if(ctl)ctl.abort()},8000),av=sinHoja;
fetch(csvPrueba||SHEET,{cache:'no-store',signal:ctl?ctl.signal:undefined}).then(function(r){if(!r.ok)throw Error('respuesta '+r.status);return r.text()}).then(function(t){
clearTimeout(tm);var rows=leerHoja(t);if(!rows)throw Error('la hoja no tiene filas válidas');try{localStorage.setItem(CACHE,JSON.stringify({t:Date.now(),rows:rows}))}catch(e){}
sinHoja=false;aplicar(rows);if(av)render(1)}).catch(function(e){clearTimeout(tm);sinHoja=true;if(!leida){leida=true;if(/^#(p-|nat)/i.test(location.hash)&&ruta()[0]==='tienda')repinta()}syncCart();render(1);
console.warn('Catálogo: no se pudo leer la hoja ('+(e&&e.message)+'). Se muestra el último catálogo guardado.')})}
traeBolsa();render(1);entra(1);
/* la hoja se lee cuando la portada ya cargó, para no quitarle internet */
(function(){var ya=false;function va(){if(!ya){ya=true;cargarHoja()}}if(document.readyState==='complete')va();else{addEventListener('load',va);setTimeout(va,3000)}})();
document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible'&&Date.now()-ultimaCarga>3e5)cargarHoja()});
