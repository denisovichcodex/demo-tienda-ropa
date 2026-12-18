/* Kit 300 de nuByte. JavaScript puro, sin librerias. Uso: ver README.md */
(() => {
'use strict';
const D = document, W = window;
const quieto = matchMedia('(prefers-reduced-motion: reduce)');
const $ = (s, r = D) => r.querySelector(s);
const $$ = (s, r = D) => [...r.querySelectorAll(s)];
const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const crear = (tag, clase, texto = '') => {
  const e = D.createElement(tag);
  e.className = clase;
  e.textContent = texto;
  return e;
};

/* ---- Motor: un solo requestAnimationFrame para todo ---- */
const tareas = [];           // cada tarea devuelve true si todavia se mueve
let pedido = 0, antes = 0;
const tic = t => {
  const dt = Math.min(64, t - antes || 16);
  antes = t;
  pedido = 0;
  let sigue = false;
  for (const f of tareas) if (f(dt)) sigue = true;
  if (sigue) pedir(); else antes = 0;
};
const pedir = () => { pedido ||= requestAnimationFrame(tic); };
addEventListener('scroll', pedir, { passive: true });
addEventListener('resize', pedir);
quieto.addEventListener('change', pedir);

// acerca "a" hacia "b" igual de rapido en celulares lentos y rapidos
const suave = (a, b, dt, min) => Math.abs(b - a) < min ? b : a + (b - a) * (1 - Math.exp(-dt / 80));

// 0 cuando la seccion llega arriba, 1 cuando termina de pasar
const recorrido = (el, fijo) => el.offsetHeight - fijo.offsetHeight;
const avance = (el, fijo) => lim(-el.getBoundingClientRect().top / (recorrido(el, fijo) || 1));

const alVer = (el, f, margen = '0px 0px -12% 0px') => {
  const o = new IntersectionObserver(es => {
    if (es.some(e => e.isIntersecting)) { o.disconnect(); f(); }
  }, { rootMargin: margen });
  o.observe(el);
};

/* ---- 1. data-scroll-carrusel="gira" | "avanza" ---- */
$$('[data-scroll-carrusel]').forEach(el => {
  const fijo = $('.k3-fijo', el), pista = $('[data-pista]', el);
  const items = [...pista.children], n = items.length;
  const gira = el.dataset.scrollCarrusel !== 'avanza';
  const giro = Math.min(360 / n, 42); // grados entre tarjetas
  let p = -1, ancho = 0, radio = 0, activa = -1;
  const medir = () => {
    ancho = 0;
    if (quieto.matches) {
      items.forEach(i => { i.style.transform = ''; });
      pista.style.transform = '';
      return;
    }
    if (gira) {
      ancho = items[0].offsetWidth;
      radio = ancho / 2 / Math.tan(giro * Math.PI / 360) * 1.12;
      items.forEach((it, i) => { it.style.transform = `rotateY(${i * giro}deg) translateZ(${radio}px)`; });
    } else {
      ancho = Math.max(0, pista.offsetWidth - pista.parentNode.clientWidth);
    }
    p = -1;
  };
  medir();
  addEventListener('resize', medir);
  quieto.addEventListener('change', medir);
  tareas.push(dt => {
    if (quieto.matches) return;
    const meta = avance(el, fijo);
    if (meta === p) return;
    p = p < 0 ? meta : suave(p, meta, dt, .0005);
    pista.style.transform = gira
      ? `translateZ(${-radio}px) rotateY(${-p * giro * (n - 1)}deg)`
      : `translateX(${-p * ancho}px)`;
    const a = Math.round(p * (n - 1));
    if (a !== activa) items.forEach((it, i) => it.classList.toggle('k3-activa', i === (activa = a)));
    return p !== meta;
  });
  // con teclado: baja o sube hasta la tarjeta que recibe el foco
  pista.addEventListener('focusin', e => {
    if (quieto.matches || !e.target.matches(':focus-visible')) return;
    const i = items.findIndex(x => x.contains(e.target));
    scrollTo({ top: el.getBoundingClientRect().top + scrollY + recorrido(el, fijo) * i / (n - 1 || 1), behavior: 'instant' });
  });
});

/* ---- 2. data-split ---- */
$$('[data-split]').forEach(el => {
  if (quieto.matches) return;
  const texto = el.textContent.trim().replace(/\s+/g, ' ');
  const vista = crear('span', '');
  const total = [...texto].length, paso = Math.min(35, 900 / total);
  let i = 0;
  vista.ariaHidden = 'true';
  texto.split(' ').forEach((palabra, k) => {
    if (k) vista.append(' ');
    const p = crear('span', 'k3-palabra');
    for (const l of palabra) {
      const s = crear('span', 'k3-letra', l);
      s.style.transitionDelay = i++ * paso + 'ms';
      p.append(s);
    }
    vista.append(p);
  });
  el.replaceChildren(crear('span', 'k3-lector', texto), vista);
  alVer(el, () => {
    el.classList.add('k3-ve');
    setTimeout(() => { el.textContent = texto; }, total * paso + 700); // vuelve a ser texto normal
  });
});

/* ---- 3. data-odometro ---- */
$$('[data-odometro]').forEach(el => {
  if (quieto.matches) return;
  const texto = el.textContent.trim().replace(/\s+/g, ' ');
  const caja = crear('span', 'k3-odo');
  caja.ariaHidden = 'true';
  let i = 0;
  for (const l of texto) {
    if (!/\d/.test(l)) { caja.append(crear('span', '', l)); continue; }
    const d = crear('span', 'k3-digito'), filas = 11 + +l;  // una vuelta completa y para en su numero
    const c = crear('span', 'k3-columna', Array.from({ length: filas }, (_, k) => k % 10).join('\n'));
    c.style.setProperty('--fin', `${-(filas - 1) / filas * 100}%`);
    c.style.transitionDelay = i++ * 120 + 'ms';
    d.append(c);
    caja.append(d);
  }
  el.replaceChildren(crear('span', 'k3-lector', texto), caja);
  alVer(el, () => el.classList.add('k3-ve'));
});

/* ---- 4. data-magnetico (solo mouse) ---- */
const imanes = $$('[data-magnetico]').map(el => ({ el, x: 0, y: 0 }));
if (imanes.length) {
  let mx = -1e4, my = -1e4;
  D.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    mx = e.clientX; my = e.clientY;
    pedir();
  }, { passive: true });
  D.documentElement.addEventListener('pointerleave', () => { mx = my = -1e4; pedir(); });
  tareas.push(dt => {
    let sigue = false;
    for (const m of imanes) {
      const r = m.el.getBoundingClientRect();
      const dx = mx - (r.left - m.x + r.width / 2), dy = my - (r.top - m.y + r.height / 2);
      const cerca = !quieto.matches && Math.abs(dx) < r.width / 2 + 60 && Math.abs(dy) < r.height / 2 + 60;
      const tx = cerca ? lim(dx * .25, -14, 14) : 0, ty = cerca ? lim(dy * .25, -10, 10) : 0;
      if (tx === m.x && ty === m.y) continue;
      m.x = suave(m.x, tx, dt, .1);
      m.y = suave(m.y, ty, dt, .1);
      m.el.style.transform = m.x || m.y ? `translate(${m.x}px,${m.y}px)` : '';
      sigue = true;
    }
    return sigue;
  });
}

/* ---- 5. data-hover-foto="foto.webp" data-alt="..." ---- */
const conFoto = $$('[data-hover-foto]');
if (conFoto.length) {
  const marco = crear('div', 'k3-foto'), img = new Image();
  let de = null, tactil = false;
  marco.append(img);
  D.body.append(marco);
  const poner = (x, y) => {
    const w = marco.offsetWidth, h = marco.offsetHeight;
    marco.style.transform = `translate(${lim(x, 12, Math.max(12, innerWidth - w - 12))}px,${lim(y, 12, Math.max(12, innerHeight - h - 12))}px)`;
  };
  const cerrar = () => { de = null; marco.classList.remove('k3-ve'); };
  const abrir = el => {
    de = el;
    img.src = el.dataset.hoverFoto;
    img.alt = el.dataset.alt || '';
    marco.classList.add('k3-ve');
  };
  const junto = el => {        // al tocar o con teclado: debajo del texto, o encima si no entra
    abrir(el);
    const r = el.getBoundingClientRect(), h = marco.offsetHeight;
    poner(r.left, r.bottom + 10 + h > innerHeight && r.top > h + 10 ? r.top - h - 10 : r.bottom + 10);
  };
  const seguir = e => poner(e.clientX + 22, e.clientY - marco.offsetHeight / 2);
  conFoto.forEach(el => {
    if (!el.matches('a[href],button')) { el.tabIndex = 0; el.role = 'button'; }
    alVer(el, () => { new Image().src = el.dataset.hoverFoto; }, '200px');
    el.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { abrir(el); seguir(e); } });
    el.addEventListener('pointermove', e => { if (e.pointerType === 'mouse' && de === el) seguir(e); });
    el.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') cerrar(); });
    el.addEventListener('focus', () => { if (!tactil && el.matches(':focus-visible')) junto(el); });
    el.addEventListener('blur', cerrar);
    el.addEventListener('click', e => {
      if (!tactil) return;
      // primer toque: foto. Segundo toque: sigue el enlace, o cierra si no es enlace
      if (de !== el) { e.preventDefault(); junto(el); } else if (!el.href) cerrar();
    });
  });
  D.addEventListener('pointerdown', e => {
    tactil = e.pointerType !== 'mouse';
    if (de && !de.contains(e.target)) cerrar();
  });
  D.addEventListener('keydown', e => { tactil = false; if (e.key === 'Escape') cerrar(); });
  addEventListener('scroll', () => { if (de) cerrar(); }, { passive: true });
}

/* ---- 6. data-vuela-bolsa (boton) + data-producto (tarjeta) + data-bolsa (icono) ----
   Al llegar avisa con el evento "k3:bolsa" (detail.boton). */
D.addEventListener('click', e => {
  const boton = e.target.closest('[data-vuela-bolsa]');
  if (!boton) return;
  const bolsa = $$('[data-bolsa]').find(b => b.offsetWidth);
  const foto = boton.dataset.vuelaBolsa ? $(boton.dataset.vuelaBolsa) : $('img', boton.closest('[data-producto]') || boton);
  const llegar = () => D.dispatchEvent(new CustomEvent('k3:bolsa', { detail: { boton } }));
  if (!bolsa || !foto || quieto.matches) return llegar();
  const a = foto.getBoundingClientRect(), b = bolsa.getBoundingClientRect();
  const x = b.left + b.width / 2 - a.left - a.width / 2, y = b.top + b.height / 2 - a.top - a.height / 2;
  const s = Math.min(1, b.width * .6 / a.width);
  const copia = crear('img', 'k3-copia');
  copia.src = foto.currentSrc || foto.src;
  copia.alt = '';
  copia.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`;
  D.body.append(copia);
  copia.animate([
    { transform: 'none', opacity: 1 },
    { transform: `translate(${x * .45}px,${y * .6 - 60}px) scale(${(1 + s) / 2.2})`, opacity: 1, offset: .5 },
    { transform: `translate(${x}px,${y}px) scale(${s})`, opacity: .4 }
  ], { duration: 700, easing: 'cubic-bezier(.4,0,.3,1)' }).onfinish = () => {
    copia.remove();
    llegar();
    bolsa.animate([1, 1.3, .9, 1.1, 1].map(k => ({ transform: `scale(${k})` })), 450);
  };
});

/* ---- 7. data-scroll-video ---- */
$$('[data-scroll-video]').forEach(el => {
  const fijo = $('.k3-fijo', el), datos = el.dataset;
  const pasos = $$('[data-paso]', el).map(x => [x, ...x.dataset.paso.split('-').map(Number)]);
  const lienzo = crear('canvas', ''), ctx = lienzo.getContext('2d', { alpha: false });
  const movil = matchMedia(datos.media || '(max-width:767px)');
  lienzo.ariaHidden = 'true';
  $('.k3-video', el).append(lienzo);
  let n = 1, blobs = [], mapas = new Map(), abriendo = new Set();
  let turno = 0, p = 0, pintado = -1, activo = false;

  // el indice disponible mas cercano a i
  const cercano = (i, hay) => {
    for (let d = 0; d < n; d++) {
      if (hay(i - d)) return i - d;
      if (hay(i + d)) return i + d;
    }
    return -1;
  };
  // solo se guardan abiertos los cuadros de alrededor: no llena la memoria del celular
  const abrir = i => {
    if (!blobs[i] || mapas.has(i) || abriendo.has(i) || abriendo.size > 2) return;
    const t = turno;
    abriendo.add(i);
    createImageBitmap(blobs[i]).then(m => {
      if (t !== turno) return m.close();
      mapas.set(i, m);
      if (mapas.size > 14) {
        const c = p * (n - 1);
        const lejos = [...mapas.keys()].reduce((a, b) => Math.abs(b - c) > Math.abs(a - c) ? b : a);
        mapas.get(lejos).close();
        mapas.delete(lejos);
      }
    }, () => { if (t === turno) blobs[i] = null; }).finally(() => {
      if (t === turno) { abriendo.delete(i); pedir(); }
    });
  };
  const pintar = () => {
    const i = Math.round(p * (n - 1));
    const quiero = cercano(i, k => blobs[k]);
    if (quiero < 0) return;
    for (const k of [quiero, quiero + 1, quiero - 1, quiero + 2]) abrir(k);
    const tengo = cercano(i, k => mapas.has(k));
    if (tengo < 0 || tengo === pintado) return;
    const m = mapas.get(tengo);
    if (lienzo.width !== m.width || lienzo.height !== m.height) { lienzo.width = m.width; lienzo.height = m.height; }
    ctx.drawImage(m, 0, 0);
    pintado = tengo;
    lienzo.classList.add('k3-ve');
  };
  const cargar = () => {
    if (!activo || quieto.matches || !W.createImageBitmap) return;
    const t = ++turno, cel = movil.matches;
    n = +(cel ? datos.celN : datos.pcN);
    mapas.forEach(m => m.close());
    blobs = []; mapas = new Map(); abriendo = new Set(); pintado = -1;
    const ruta = i => (cel ? datos.cel : datos.pc).replace('{n}', String(i + 1).padStart(3, '0'));
    // primero pocos cuadros repartidos y luego los del medio: el efecto funciona desde el inicio
    const orden = new Set([0, n - 1]);
    for (const salto of navigator.connection?.saveData ? [16, 4] : [16, 8, 4, 2, 1])
      for (let i = 0; i < n; i += salto) orden.add(i);
    const cola = [...orden], fallo = new Set();
    const bajar = async () => {
      while (cola.length && t === turno) {
        const i = cola.shift();
        try {
          const r = await fetch(ruta(i), { priority: 'low' });
          const b = r.ok && await r.blob();
          if (b && t === turno) { blobs[i] = b; pedir(); }
        } catch { // sin senal: se intenta una vez mas al final; mientras, se usa el cuadro mas cercano
          if (!fallo.has(i)) { fallo.add(i); cola.push(i); }
        }
      }
    };
    for (let k = 0; k < 4; k++) bajar();
  };
  tareas.push(dt => {
    if (quieto.matches) return;
    const meta = avance(el, fijo);
    p = suave(p, meta, dt, .0005);
    for (const [x, a, b] of pasos) x.classList.toggle('k3-on', p >= a && p <= b);
    pintar();
    return p !== meta;
  });
  movil.addEventListener('change', cargar);
  quieto.addEventListener('change', cargar);
  // espera a que la pagina termine de cargar para no competir con ella
  const empezar = () => alVer(el, () => { activo = true; cargar(); }, '100% 0px');
  const luego = () => W.requestIdleCallback ? requestIdleCallback(empezar, { timeout: 1500 }) : setTimeout(empezar, 300);
  if (D.readyState === 'complete') luego(); else addEventListener('load', luego);
});

pedir();
})();
