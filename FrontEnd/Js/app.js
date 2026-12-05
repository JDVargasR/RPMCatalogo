// ============================================================
// RPM Silenciadores - Catálogo
// Aplicación de una sola página. No hace falta editar este archivo
// para agregar productos o categorías: ver README.md
// ============================================================

(() => {
    'use strict';

    const CFG = window.RPM_CONFIG;
    const categorias = new Map();
    const $ = (sel, raiz = document) => raiz.querySelector(sel);

    // ------------------------------------------------------------
    // Registro de categorías (lo llaman los archivos Js/catalogo/*.js)
    // ------------------------------------------------------------
    window.RPM = {
        categoria(def) {
            if (!def || !def.slug) {
                console.error('[RPM] Categoría sin "slug":', def);
                return;
            }
            categorias.set(def.slug, normalizarCategoria(def));
        },
    };

    function normalizarCategoria(def) {
        const carpeta = def.carpeta ? def.carpeta.replace(/\/+$/, '') + '/' : '';
        const comunes = def.comunes || {};
        const usados = new Set();

        const productos = (def.productos || []).map((p) => {
            let id = p.id || slugify(p.nombre);
            while (usados.has(id)) id += '-2';
            usados.add(id);

            // Primero las especificaciones propias, luego las comunes
            const especificaciones = { ...(p.especificaciones || {}) };
            for (const [k, v] of Object.entries(comunes)) {
                if (!(k in especificaciones)) especificaciones[k] = v;
            }

            const producto = {
                ...p,
                id,
                categoria: def.slug,
                fotos: (p.fotos || []).map((f) => carpeta + f),
                propias: p.especificaciones || {},
                especificaciones,
            };
            producto.texto = normalizar([
                p.nombre, p.descripcion, p.grupo, def.nombre, ...Object.values(especificaciones),
            ].join(' '));
            return producto;
        });

        const precios = productos.map((p) => p.precio).filter((n) => typeof n === 'number');
        return {
            ...def,
            vista: def.vista || 'tarjetas',
            portada: def.portada ? carpeta + def.portada : productos.find((p) => p.fotos[0])?.fotos[0],
            productos,
            desde: precios.length ? Math.min(...precios) : null,
        };
    }

    // ------------------------------------------------------------
    // Utilidades
    // ------------------------------------------------------------
    function slugify(texto = '') {
        return normalizar(texto).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    }

    function normalizar(texto = '') {
        return String(texto).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
    }

    function esc(texto = '') {
        return String(texto).replace(/[&<>"']/g, (c) => ({
            '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
        })[c]);
    }

    function precio(valor) {
        if (typeof valor !== 'number') return 'Consultar';
        return CFG.moneda + Math.round(valor).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    }

    const ETIQUETAS = { diametro: 'Diámetro', garantia: 'Garantía', estandar: 'Estándar', grupo: 'Tipo' };
    function etiqueta(clave) {
        if (ETIQUETAS[clave]) return ETIQUETAS[clave];
        const t = clave.replace(/_/g, ' ');
        return t.charAt(0).toUpperCase() + t.slice(1);
    }

    // Convierte medidas como '2 1/4"' en números para ordenarlas
    function valorMedida(texto) {
        const m = String(texto).match(/(\d+(?:\.\d+)?)(?:\s+(\d+)\/(\d+))?/);
        if (!m) return Infinity;
        return parseFloat(m[1]) + (m[2] ? m[2] / m[3] : 0);
    }

    function ordenarValores(valores) {
        return [...valores].sort((a, b) => {
            const d = valorMedida(a) - valorMedida(b);
            return Number.isFinite(d) && d !== 0 ? d : a.localeCompare(b, 'es');
        });
    }

    function urlProducto(p) {
        return `${location.origin}${location.pathname}#/${p.categoria}/${p.id}`;
    }

    function linkWhatsApp(mensaje) {
        return `https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(mensaje)}`;
    }

    function mensajeProducto(p) {
        return `Hola, me interesa este producto: ${p.nombre} (${precio(p.precio)}).\n${urlProducto(p)}`;
    }

    function mostrarToast(texto) {
        const toast = $('#toast');
        toast.textContent = texto;
        toast.classList.add('visible');
        clearTimeout(mostrarToast.t);
        mostrarToast.t = setTimeout(() => toast.classList.remove('visible'), 2200);
    }

    // ------------------------------------------------------------
    // Imágenes: usa la versión optimizada (Img/_min o Img/_med) y si no
    // existe cae a la original; si tampoco existe muestra un marcador.
    // ------------------------------------------------------------
    const SIN_FOTO = 'data:image/svg+xml,' + encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 375"><rect width="300" height="375" fill="#1c181c"/>' +
        '<g fill="none" stroke="#4a4249" stroke-width="8" stroke-linejoin="round"><rect x="95" y="140" width="110" height="80" rx="10"/>' +
        '<circle cx="150" cy="180" r="22"/><path d="M125 140l10-16h30l10 16"/></g>' +
        '<text x="150" y="265" fill="#6b6369" font-family="sans-serif" font-size="20" text-anchor="middle">Sin imagen</text></svg>'
    );

    function rutaImagen(ruta, tamano) {
        if (!ruta) return SIN_FOTO;
        if (!tamano) return encodeURI('Img/' + ruta);
        return encodeURI(`Img/${tamano}/${ruta.replace(/\.[^.\/]+$/, '')}.webp`);
    }

    function img(ruta, tamano, { alt = '', clase = '', lazy = true } = {}) {
        const respaldo = ruta ? ` data-respaldo="${esc(rutaImagen(ruta))}"` : '';
        return `<img src="${esc(rutaImagen(ruta, tamano))}"${respaldo} alt="${esc(alt)}"` +
            `${clase ? ` class="${clase}"` : ''}${lazy ? ' loading="lazy" decoding="async"' : ''}>`;
    }

    document.addEventListener('load', (e) => {
        const el = e.target;
        if (el.tagName === 'IMG' && el.naturalWidth > el.naturalHeight * 1.1) el.classList.add('horizontal');
    }, true);

    document.addEventListener('error', (e) => {
        const el = e.target;
        if (el.tagName !== 'IMG') return;
        if (el.dataset.respaldo) {
            const r = el.dataset.respaldo;
            delete el.dataset.respaldo;
            el.src = r;
        } else if (!el.src.startsWith('data:')) {
            el.src = SIN_FOTO;
        }
    }, true);

    // ------------------------------------------------------------
    // Íconos (SVG en línea, sin dependencias externas)
    // ------------------------------------------------------------
    const ICONOS = {
        buscar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
        cerrar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
        flechaIzq: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>',
        flechaDer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',
        compartir: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>',
        ampliar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>',
        telefono: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>',
        correo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/></svg>',
        whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5.3-.5c.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 0 1 2.2 12C2.2 6.6 6.6 2.2 12 2.2c2.6 0 5.1 1 6.9 2.9a9.7 9.7 0 0 1 2.9 6.9c0 5.4-4.4 9.8-9.8 9.8zm8.4-18.2A11.8 11.8 0 0 0 12 .1C5.5.1.1 5.5.1 12c0 2.1.5 4.1 1.6 5.9L0 24l6.3-1.6c1.7.9 3.7 1.4 5.7 1.4 6.5 0 11.9-5.3 11.9-11.9 0-3.2-1.2-6.2-3.5-8.4z"/></svg>',
        facebook: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M24 12a12 12 0 1 0-13.9 11.9v-8.4h-3V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12z"/></svg>',
        instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4.5"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
    };

    function pintarIconos(raiz = document) {
        raiz.querySelectorAll('[data-icono]').forEach((el) => {
            el.insertAdjacentHTML('afterbegin', ICONOS[el.dataset.icono] || '');
            el.removeAttribute('data-icono');
        });
    }

    // ------------------------------------------------------------
    // Carga de datos
    // ------------------------------------------------------------
    function cargarScript(src) {
        return new Promise((resolver) => {
            const s = document.createElement('script');
            s.src = src;
            s.onload = resolver;
            s.onerror = () => {
                console.error('[RPM] No se pudo cargar', src);
                resolver();
            };
            document.head.appendChild(s);
        });
    }

    function categoriasVisibles() {
        return CFG.categorias.map((slug) => categorias.get(slug)).filter((c) => c && !c.oculta);
    }

    // ------------------------------------------------------------
    // Componentes
    // ------------------------------------------------------------
    function tarjetaProducto(p, { mostrarCategoria = false } = {}) {
        const meta = Object.values(p.propias)
            .filter((v) => String(v).length <= 22)
            .slice(0, 2)
            .map(esc).join(' · ');
        const cat = categorias.get(p.categoria);
        const zoom = p.zoom ? ` style="--zoom:${Number(p.zoom) || 1}"` : '';
        return `
            <a class="tarjeta" href="#/${p.categoria}/${p.id}">
                <div class="tarjeta-img"${zoom}>${img(p.fotos[0], '_min', { alt: p.nombre })}</div>
                <div class="tarjeta-cuerpo">
                    ${mostrarCategoria ? `<span class="tarjeta-cat">${esc(cat.nombre)}</span>` : ''}
                    <h3>${esc(p.nombre)}</h3>
                    ${meta ? `<p class="tarjeta-meta">${meta}</p>` : ''}
                    <span class="precio">${precio(p.precio)}</span>
                </div>
            </a>`;
    }

    function rejilla(productos, opciones) {
        return `<div class="rejilla">${productos.map((p) => tarjetaProducto(p, opciones)).join('')}</div>`;
    }

    function vacio(texto) {
        return `<div class="vacio">${ICONOS.buscar}<p>${esc(texto)}</p>
            <a class="btn btn-secundario" href="${linkWhatsApp('Hola, estoy buscando un producto que no encuentro en el catálogo.')}" target="_blank" rel="noopener">
                ${ICONOS.whatsapp} Preguntar por WhatsApp</a></div>`;
    }

    // ------------------------------------------------------------
    // Vistas
    // ------------------------------------------------------------
    const vista = $('#vista');
    let vistaActual = null; // { tipo, slug }

    function vistaInicio() {
        const cats = categoriasVisibles();
        const total = cats.reduce((n, c) => n + c.productos.length, 0);
        document.title = `${CFG.nombre} | Catálogo`;

        vista.innerHTML = `
            <section class="hero">
                <div class="contenedor hero-grid">
                    <div>
                        <span class="sobretitulo">Catálogo ${new Date().getFullYear()}</span>
                        <h1>Todo para tu sistema de escape</h1>
                        <p>${esc(CFG.eslogan)}</p>
                        <form class="buscador buscador-grande" data-buscador role="search">
                            <input type="search" name="q" placeholder="Ej: catalizador OBD II, flexible 2 1/4, V-Band…" aria-label="Buscar productos" autocomplete="off">
                            <button type="submit" class="btn btn-primario">${ICONOS.buscar}<span>Buscar</span></button>
                        </form>
                        <div class="hero-datos">
                            <div><b>${total}</b><span>productos</span></div>
                            <div><b>${cats.length}</b><span>categorías</span></div>
                            <a href="${linkWhatsApp('Hola, quisiera hacer una consulta.')}" target="_blank" rel="noopener">${ICONOS.whatsapp}<span>Cotiza por WhatsApp</span></a>
                        </div>
                    </div>
                    <img class="hero-logo" src="Img/Logo/Logo - No Fondo.png" alt="${esc(CFG.nombre)}">
                </div>
            </section>
            <section class="contenedor seccion" id="categorias">
                <h2 class="titulo-seccion">Categorías</h2>
                <div class="rejilla-categorias">
                    ${cats.map((c) => `
                        <a class="categoria" href="#/${c.slug}">
                            <div class="categoria-img">${img(c.portada, '_min', { alt: c.nombre })}</div>
                            <div class="categoria-cuerpo">
                                <h3>${esc(c.nombre)}</h3>
                                <p>${esc(c.descripcion || '')}</p>
                                <span class="categoria-meta">${c.productos.length} producto${c.productos.length === 1 ? '' : 's'}${c.desde !== null ? ` · desde <b>${precio(c.desde)}</b>` : ''}</span>
                            </div>
                        </a>`).join('')}
                </div>
            </section>`;
    }

    function vistaCategoria(cat) {
        document.title = `${cat.nombre} | ${CFG.nombre}`;
        const estado = { texto: '', filtro: '', orden: 'defecto' };

        // filtro: 'grupo' filtra por grupo; cualquier otro valor, por esa especificación
        const valorDe = (p) => (cat.filtro === 'grupo' ? p.grupo : p.especificaciones[cat.filtro]);
        const valoresFiltro = !cat.filtro ? []
            : cat.filtro === 'grupo' && cat.grupos ? cat.grupos
            : ordenarValores(new Set(cat.productos.map(valorDe).filter(Boolean)));

        vista.innerHTML = `
            <section class="cabecera">
                <div class="contenedor">
                    <nav class="migas" aria-label="Ruta"><a href="#/">Inicio</a><span>/</span>${esc(cat.nombre)}</nav>
                    <h1>${esc(cat.nombre)}</h1>
                    ${cat.descripcion ? `<p>${esc(cat.descripcion)}</p>` : ''}
                </div>
            </section>
            <section class="contenedor seccion">
                ${cat.vista === 'lista' ? '' : `
                <div class="herramientas">
                    <label class="buscador buscador-local">
                        ${ICONOS.buscar}
                        <input type="search" placeholder="Filtrar en ${esc(cat.nombre.toLowerCase())}…" data-control="texto" aria-label="Filtrar productos">
                    </label>
                    <select data-control="orden" aria-label="Ordenar">
                        <option value="defecto">Orden recomendado</option>
                        <option value="precio-asc">Precio: menor a mayor</option>
                        <option value="precio-desc">Precio: mayor a menor</option>
                        <option value="nombre">Nombre: A-Z</option>
                    </select>
                    ${valoresFiltro.length > 1 ? `
                    <div class="chips" role="group" aria-label="Filtrar por ${esc(etiqueta(cat.filtro))}">
                        <span class="chips-titulo">${esc(etiqueta(cat.filtro))}:</span>
                        <button type="button" class="chip activo" data-filtro="">Todos</button>
                        ${valoresFiltro.map((v) => `<button type="button" class="chip" data-filtro="${esc(v)}">${esc(v)}</button>`).join('')}
                    </div>` : ''}
                </div>`}
                <div id="resultados"></div>
            </section>`;

        const resultados = $('#resultados');

        function pintar() {
            if (cat.vista === 'lista') {
                resultados.innerHTML = listaPrecios(cat);
                return;
            }
            const q = normalizar(estado.texto.trim()).split(/\s+/).filter(Boolean);
            let lista = cat.productos.filter((p) =>
                (!estado.filtro || valorDe(p) === estado.filtro) &&
                q.every((palabra) => p.texto.includes(palabra)));

            if (estado.orden === 'precio-asc') lista.sort((a, b) => (a.precio ?? Infinity) - (b.precio ?? Infinity));
            if (estado.orden === 'precio-desc') lista.sort((a, b) => (b.precio ?? -1) - (a.precio ?? -1));
            if (estado.orden === 'nombre') lista.sort((a, b) => a.nombre.localeCompare(b.nombre, 'es', { numeric: true }));

            if (!lista.length) {
                resultados.innerHTML = vacio('No encontramos productos con esos filtros.');
                return;
            }

            if (cat.grupos && cat.grupos.length) {
                const grupos = [...cat.grupos, ...new Set(lista.map((p) => p.grupo).filter((g) => !cat.grupos.includes(g)))];
                resultados.innerHTML = grupos.map((g) => {
                    const items = lista.filter((p) => (p.grupo || undefined) === (g || undefined));
                    if (!items.length) return '';
                    return `<div class="grupo"><h2 class="titulo-grupo">${esc(g || 'Otros')} <span>${items.length}</span></h2>${rejilla(items)}</div>`;
                }).join('');
            } else {
                resultados.innerHTML = rejilla(lista);
            }
        }

        vista.querySelectorAll('[data-control]').forEach((el) => {
            el.addEventListener('input', () => {
                estado[el.dataset.control] = el.value;
                pintar();
            });
        });
        vista.querySelectorAll('[data-filtro]').forEach((chip) => {
            chip.addEventListener('click', () => {
                estado.filtro = chip.dataset.filtro;
                vista.querySelectorAll('[data-filtro]').forEach((c) => c.classList.toggle('activo', c === chip));
                pintar();
            });
        });

        pintar();
    }

    function listaPrecios(cat) {
        return `
            <div class="lista">
                ${cat.portada ? `<div class="lista-portada">${img(cat.portada, '_med', { alt: cat.nombre, lazy: false })}</div>` : ''}
                <div class="lista-tabla" role="table" aria-label="Precios de ${esc(cat.nombre)}">
                    <div class="lista-fila lista-encabezado" role="row">
                        <span role="columnheader">Medida</span>
                        <span role="columnheader">Detalle</span>
                        <span role="columnheader">Precio</span>
                        <span role="columnheader"><span class="sr">Consultar</span></span>
                    </div>
                    ${cat.productos.map((p) => `
                        <div class="lista-fila" role="row">
                            <b role="cell">${esc(p.nombre)}</b>
                            <span role="cell" class="lista-detalle">${Object.entries(p.especificaciones).map(([k, v]) => `${esc(etiqueta(k))}: ${esc(v)}`).join(' · ')}</span>
                            <span role="cell" class="precio">${precio(p.precio)}</span>
                            <span role="cell"><a class="btn btn-wa btn-chico" href="${linkWhatsApp(`Hola, me interesa: ${cat.nombre} - ${p.nombre} (${precio(p.precio)}).`)}" target="_blank" rel="noopener">${ICONOS.whatsapp}<span>Consultar</span></a></span>
                        </div>`).join('')}
                </div>
            </div>`;
    }

    function vistaBusqueda(consulta) {
        document.title = `Buscar: ${consulta} | ${CFG.nombre}`;
        vista.innerHTML = `
            <section class="cabecera">
                <div class="contenedor">
                    <nav class="migas" aria-label="Ruta"><a href="#/">Inicio</a><span>/</span>Búsqueda</nav>
                    <h1>Resultados para “<span id="textoBusqueda"></span>”</h1>
                    <p id="conteoBusqueda"></p>
                </div>
            </section>
            <section class="contenedor seccion" id="resultados"></section>`;
        $('#textoBusqueda').textContent = consulta;

        const palabras = normalizar(consulta).split(/\s+/).filter(Boolean);
        const lista = categoriasVisibles()
            .flatMap((c) => c.productos)
            .filter((p) => palabras.every((w) => p.texto.includes(w)));

        $('#conteoBusqueda').textContent = `${lista.length} producto${lista.length === 1 ? '' : 's'} encontrado${lista.length === 1 ? '' : 's'}`;
        $('#resultados').innerHTML = lista.length
            ? rejilla(lista, { mostrarCategoria: true })
            : vacio('No encontramos productos con esa búsqueda.');
        $('#buscadorGlobal input').value = consulta;
    }

    function vistaNoEncontrada() {
        document.title = `No encontrado | ${CFG.nombre}`;
        vista.innerHTML = `<section class="contenedor seccion">${vacio('Esta página no existe o el producto ya no está disponible.')}
            <p class="centrado"><a class="btn btn-primario" href="#/">Volver al inicio</a></p></section>`;
    }

    // ------------------------------------------------------------
    // Modal de producto
    // ------------------------------------------------------------
    const modal = $('#modalProducto');
    const lightbox = $('#lightbox');
    let modalAbiertoConNavegacion = false;

    function abrirProducto(p) {
        const cat = categorias.get(p.categoria);
        const fotos = p.fotos.length ? p.fotos : [null];
        const specs = Object.entries(p.especificaciones);

        modal.innerHTML = `
            <div class="modal-caja">
                <button type="button" class="modal-cerrar" data-cerrar aria-label="Cerrar">${ICONOS.cerrar}</button>
                <div class="galeria">
                    <div class="galeria-pista" tabindex="0" aria-label="Fotos del producto">
                        ${fotos.map((f, i) => `<figure data-i="${i}"${f ? ` style="--fondo-img:url('${esc(new URL(rutaImagen(f, '_min'), document.baseURI).href)}')"` : ''}>${img(f, '_med', { alt: `${p.nombre} - foto ${i + 1}`, lazy: i > 0 })}</figure>`).join('')}
                    </div>
                    ${fotos.length > 1 ? `
                        <button type="button" class="galeria-flecha izq" data-mover="-1" aria-label="Foto anterior">${ICONOS.flechaIzq}</button>
                        <button type="button" class="galeria-flecha der" data-mover="1" aria-label="Foto siguiente">${ICONOS.flechaDer}</button>
                        <div class="galeria-miniaturas">
                            ${fotos.map((f, i) => `<button type="button" class="${i === 0 ? 'activa' : ''}" data-ir="${i}" aria-label="Ver foto ${i + 1}">${img(f, '_min', { alt: '' })}</button>`).join('')}
                        </div>` : ''}
                    ${fotos[0] ? `<button type="button" class="galeria-ampliar" data-ampliar aria-label="Ver foto en grande">${ICONOS.ampliar}</button>` : ''}
                </div>
                <div class="modal-info">
                    <span class="modal-cat">${esc(cat.nombre)}${p.grupo ? ` · ${esc(p.grupo)}` : ''}</span>
                    <h2 id="modalTitulo">${esc(p.nombre)}</h2>
                    <div class="precio precio-grande">${precio(p.precio)}</div>
                    ${p.descripcion ? `<p class="modal-desc">${esc(p.descripcion)}</p>` : ''}
                    ${specs.length ? `
                        <h3>Especificaciones</h3>
                        <dl class="specs">${specs.map(([k, v]) => `<div><dt>${esc(etiqueta(k))}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>` : ''}
                    <div class="modal-acciones">
                        <a class="btn btn-wa" href="${linkWhatsApp(mensajeProducto(p))}" target="_blank" rel="noopener">${ICONOS.whatsapp} Consultar por WhatsApp</a>
                        <button type="button" class="btn btn-secundario" data-compartir>${ICONOS.compartir} Compartir</button>
                    </div>
                </div>
            </div>`;

        const pista = $('.galeria-pista', modal);
        const indiceActual = () => Math.round(pista.scrollLeft / pista.clientWidth);
        const ir = (i) => pista.scrollTo({ left: i * pista.clientWidth, behavior: 'smooth' });

        pista.addEventListener('scroll', () => {
            const i = indiceActual();
            modal.querySelectorAll('[data-ir]').forEach((b) => b.classList.toggle('activa', +b.dataset.ir === i));
        }, { passive: true });

        pista.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowRight') ir(Math.min(indiceActual() + 1, fotos.length - 1));
            if (e.key === 'ArrowLeft') ir(Math.max(indiceActual() - 1, 0));
        });

        modal.onclick = (e) => {
            const t = e.target.closest('button') || e.target;
            if (e.target === modal || t.matches('[data-cerrar]')) cerrarProducto();
            else if (t.matches('[data-ir]')) ir(+t.dataset.ir);
            else if (t.matches('[data-mover]')) ir((indiceActual() + +t.dataset.mover + fotos.length) % fotos.length);
            else if (t.matches('[data-ampliar]') || e.target.closest('.galeria-pista img')) ampliar(fotos[indiceActual()], p.nombre);
            else if (t.matches('[data-compartir]')) compartir(p);
        };

        document.title = `${p.nombre} | ${CFG.nombre}`;
        if (!modal.open) modal.showModal();
        document.documentElement.classList.add('sin-scroll');
        pista.focus({ preventScroll: true });
    }

    function cerrarProducto() {
        if (!modal.open) return;
        const slug = vistaActual?.slug;
        if (modalAbiertoConNavegacion) history.back();
        else history.replaceState(null, '', `#/${slug || ''}`);
        modalAbiertoConNavegacion = false;
        ocultarModal();
        if (slug && categorias.get(slug)) document.title = `${categorias.get(slug).nombre} | ${CFG.nombre}`;
    }

    function ocultarModal() {
        if (modal.open) modal.close();
        document.documentElement.classList.remove('sin-scroll');
    }

    // Esc cierra el modal: dejamos que el router actualice la URL
    modal.addEventListener('cancel', (e) => {
        e.preventDefault();
        cerrarProducto();
    });

    function ampliar(ruta, alt) {
        if (!ruta) return;
        const imagen = $('img', lightbox);
        imagen.src = rutaImagen(ruta, '_med');
        imagen.dataset.respaldo = rutaImagen(ruta);
        imagen.alt = alt;
        lightbox.showModal();
    }
    lightbox.addEventListener('click', () => lightbox.close());

    async function compartir(p) {
        const datos = { title: p.nombre, text: `${p.nombre} - ${precio(p.precio)}`, url: urlProducto(p) };
        try {
            if (navigator.share) {
                await navigator.share(datos);
            } else {
                await navigator.clipboard.writeText(datos.url);
                mostrarToast('Enlace copiado');
            }
        } catch (err) {
            if (err.name !== 'AbortError') mostrarToast('No se pudo compartir');
        }
    }

    // ------------------------------------------------------------
    // Router  (#/ , #/categoria , #/categoria/producto , #/buscar/texto)
    // ------------------------------------------------------------
    function rutaActual() {
        const [a = '', b = ''] = location.hash.replace(/^#\/?/, '').split('/');
        return { a: decodeURIComponent(a), b: decodeURIComponent(b) };
    }

    function enrutar() {
        const { a, b } = rutaActual();
        const cat = categorias.get(a);
        let siguiente;

        if (!a) siguiente = { tipo: 'inicio' };
        else if (a === 'buscar') siguiente = { tipo: 'buscar', q: b };
        else if (cat) siguiente = { tipo: 'categoria', slug: a };
        else siguiente = { tipo: '404' };

        const mismaVista = vistaActual && JSON.stringify(vistaActual) === JSON.stringify(siguiente);
        if (!mismaVista) {
            ocultarModal();
            vistaActual = siguiente;
            if (siguiente.tipo === 'inicio') vistaInicio();
            if (siguiente.tipo === 'buscar') vistaBusqueda(b);
            if (siguiente.tipo === 'categoria') vistaCategoria(cat);
            if (siguiente.tipo === '404') vistaNoEncontrada();
            window.scrollTo(0, 0);
        }

        if (siguiente.tipo === 'categoria' && b) {
            const p = cat.productos.find((x) => x.id === b);
            if (p) abrirProducto(p);
            else history.replaceState(null, '', `#/${a}`);
        } else {
            modalAbiertoConNavegacion = false;
            ocultarModal();
        }

        marcarTabActiva(siguiente.slug);
    }

    // Saber si el modal se abrió desde un clic dentro del sitio (para que
    // "cerrar" equivalga a "atrás") o desde un enlace compartido.
    document.addEventListener('click', (e) => {
        const a = e.target.closest('a[href^="#/"]');
        if (a && a.getAttribute('href').split('/').length === 3) modalAbiertoConNavegacion = true;
    });

    // ------------------------------------------------------------
    // Estructura fija: pestañas, pie, buscador, WhatsApp
    // ------------------------------------------------------------
    function pintarEstructura() {
        $('#tabsCategorias').innerHTML =
            `<a href="#/" data-tab="">Inicio</a>` +
            categoriasVisibles().map((c) => `<a href="#/${c.slug}" data-tab="${c.slug}">${esc(c.nombre)}</a>`).join('');

        const { redes = {} } = CFG;
        $('#pie').innerHTML = `
            <div>
                <img src="Img/Logo/Logo - No Fondo.png" alt="${esc(CFG.nombre)}" class="pie-logo" loading="lazy">
                <p>${esc(CFG.sobreNosotros)}</p>
            </div>
            <div>
                <h4>Categorías</h4>
                <ul>${categoriasVisibles().map((c) => `<li><a href="#/${c.slug}">${esc(c.nombre)}</a></li>`).join('')}</ul>
            </div>
            <div>
                <h4>Contacto</h4>
                <ul class="pie-contacto">
                    <li><a href="${linkWhatsApp('Hola, quisiera hacer una consulta.')}" target="_blank" rel="noopener">${ICONOS.whatsapp} ${esc(CFG.telefono)}</a></li>
                    <li><a href="tel:+${CFG.whatsapp}">${ICONOS.telefono} Llamar</a></li>
                    <li><a href="mailto:${esc(CFG.email)}">${ICONOS.correo} ${esc(CFG.email)}</a></li>
                </ul>
                <div class="redes">
                    ${redes.facebook ? `<a href="${esc(redes.facebook)}" target="_blank" rel="noopener" aria-label="Facebook">${ICONOS.facebook}</a>` : ''}
                    ${redes.instagram ? `<a href="${esc(redes.instagram)}" target="_blank" rel="noopener" aria-label="Instagram">${ICONOS.instagram}</a>` : ''}
                    <a href="${linkWhatsApp('Hola')}" target="_blank" rel="noopener" aria-label="WhatsApp">${ICONOS.whatsapp}</a>
                </div>
            </div>
            <p class="pie-copy">© ${new Date().getFullYear()} ${esc(CFG.nombre)}. Precios sujetos a cambio sin previo aviso.</p>`;

        $('#waFlotante').href = linkWhatsApp('Hola, quisiera hacer una consulta sobre el catálogo.');
    }

    function marcarTabActiva(slug = '') {
        document.querySelectorAll('[data-tab]').forEach((t) => {
            const activa = t.dataset.tab === slug && (slug || vistaActual?.tipo === 'inicio');
            t.classList.toggle('activa', !!activa);
            if (activa) t.scrollIntoView({ block: 'nearest', inline: 'center' });
        });
    }

    document.addEventListener('submit', (e) => {
        const form = e.target.closest('#buscadorGlobal, [data-buscador]');
        if (!form) return;
        e.preventDefault();
        const q = form.q.value.trim();
        if (q) location.hash = `#/buscar/${encodeURIComponent(q)}`;
        form.q.blur();
    });

    // ------------------------------------------------------------
    // Inicio
    // ------------------------------------------------------------
    pintarIconos();
    Promise.all(CFG.categorias.map((slug) => cargarScript(`Js/catalogo/${slug}.js`))).then(() => {
        pintarEstructura();
        window.addEventListener('hashchange', enrutar);
        enrutar();
    });
})();
