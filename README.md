# RPM Silenciadores — Catálogo

Catálogo web (sin frameworks ni compilación) de silenciadores, catalizadores, flexibles, accesorios y tubería.
Es una sola página que funciona en celular, tablet y computadora.

## Estructura

```
FrontEnd/
├── Index.html                 ← La única página del sitio
├── Css/estilos.css            ← Todo el diseño (colores de marca al inicio, en :root)
├── Js/
│   ├── config.js              ← Datos del negocio y ORDEN de las categorías
│   ├── app.js                 ← Lógica (no hace falta tocarlo para agregar productos)
│   └── catalogo/              ← UN archivo por categoría
│       ├── catalizadores.js
│       ├── flexibles.js
│       └── ...
└── Img/
    ├── Catalizadores/...      ← Fotos originales
    ├── _min/  _med/           ← Versiones livianas (se generan solas, no editar)
tools/
└── optimizar_imagenes.py      ← Genera _min y _med
```

## Agregar un producto

1. Copia las fotos a la carpeta de la categoría, por ejemplo `FrontEnd/Img/Catalizadores/D700/`.
2. Abre el archivo de la categoría (ej. `FrontEnd/Js/catalogo/catalizadores.js`) y agrega un bloque dentro de `productos`:

```js
{
    nombre: 'Catalizador D700 OBD II - 3000CC',
    precio: 48000,                       // sin precio => muestra "Consultar"
    fotos: ['D700/Frontal.jpeg', 'D700/Lateral.jpeg'],   // relativas a `carpeta`; la 1ª es la principal
    descripcion: 'Texto que aparece en el detalle.',
    especificaciones: { tipo: 'OBD II', largo: '13"' },
},
```

3. Corre `python tools/optimizar_imagenes.py` (requiere `pip install pillow`).
   Si se te olvida, el sitio igual funciona usando las fotos originales, solo carga más lento.

Campos opcionales de un producto:

| Campo    | Para qué sirve |
|----------|----------------|
| `grupo`  | Lo pone bajo un subtítulo dentro de la categoría (ej. `'Redondos'`). |
| `zoom`   | Acerca la foto en la tarjeta si el producto se ve pequeño (ej. `1.3`). Solo afecta la tarjeta, no el detalle. |
| `id`     | Identificador del enlace. Si no se pone se genera del nombre. Ponlo si vas a renombrar un producto y quieres que los enlaces viejos sigan sirviendo. |

## Agregar una categoría nueva

1. Crea `FrontEnd/Js/catalogo/mi-categoria.js` (copia uno existente como base):

```js
RPM.categoria({
    slug: 'mi-categoria',                // igual al nombre del archivo; se usa en la URL
    nombre: 'Mi Categoría',
    descripcion: 'Texto corto para la tarjeta y el encabezado.',
    carpeta: 'MiCategoria',              // carpeta dentro de FrontEnd/Img
    filtro: 'bocas',                     // opcional: botones para filtrar por esa especificación (o 'grupo')
    grupos: ['Tipo A', 'Tipo B'],        // opcional: orden de los subtítulos
    comunes: { garantia: 'Ante defectos de fábrica' },   // opcional: specs que comparten todos
    // vista: 'lista', portada: 'foto.png' // opcional: tabla de precios con una sola foto (como Tubería)
    // oculta: true                        // opcional: no aparece en el menú
    productos: [ /* ... */ ],
});
```

2. Agrega `'mi-categoria'` a la lista `categorias` en `FrontEnd/Js/config.js` (ahí defines el orden).

Listo: aparece sola en el inicio, en el menú, en el pie de página y en el buscador.

## Cambiar teléfono, correo o redes

Todo está en `FrontEnd/Js/config.js`.

## Probar en local

Abre `FrontEnd/Index.html` en el navegador (doble clic) o, mejor, sirve la carpeta:

```
cd FrontEnd
python -m http.server 8000
```

y entra a http://localhost:8000

## URLs

| URL | Qué muestra |
|-----|-------------|
| `/frontend` | Inicio |
| `/frontend#/catalizadores` | Una categoría |
| `/frontend#/catalizadores/catalizador-d100-obd-i-1800cc` | Un producto (se puede compartir) |
| `/frontend#/buscar/v-band` | Búsqueda |

Las URLs antiguas (`/frontend/catalizadores`, `/FrontEnd/Html/Catalizadores.html`, etc.) redirigen a las nuevas desde `vercel.json`.
