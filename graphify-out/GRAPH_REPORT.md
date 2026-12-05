# Graph Report - RPMCatalogo  (2026-12-05)

## Corpus Check
- Corpus is ~10,528 words - fits in a single context window. You may not need a graph.

## Summary
- 81 nodes · 140 edges · 14 communities (7 shown, 7 thin omitted)
- Extraction: 87% EXTRACTED · 13% INFERRED · 0% AMBIGUOUS · INFERRED: 18 edges (avg confidence: 0.8)
- Token cost: 49,623 input · 0 output

## Community Hubs (Navigation)
- Page Shell & Architecture Docs
- Routing & UI Helpers
- Product Cards & WhatsApp
- Category Views & Search
- Image Optimization Script
- FrontEnd Vercel Config
- Root Vercel Config

## God Nodes (most connected - your core abstractions)
1. `abrirProducto()` - 12 edges
2. `esc()` - 10 edges
3. `Catalog SPA Shell (FrontEnd/Index.html)` - 10 edges
4. `enrutar()` - 9 edges
5. `precio()` - 7 edges
6. `img()` - 7 edges
7. `vistaInicio()` - 7 edges
8. `listaPrecios()` - 7 edges
9. `linkWhatsApp()` - 6 edges
10. `vacio()` - 6 edges

## Surprising Connections (you probably didn't know these)
- `Catalog SPA Shell (FrontEnd/Index.html)` --references--> `estilos.css (all styling, brand colors in :root)`  [INFERRED]
  FrontEnd/Index.html → README.md
- `Local testing via python -m http.server` --references--> `Catalog SPA Shell (FrontEnd/Index.html)`  [EXTRACTED]
  README.md → FrontEnd/Index.html
- `RPM Silenciadores Catalogo (no-framework web catalog)` --references--> `Catalog SPA Shell (FrontEnd/Index.html)`  [EXTRACTED]
  README.md → FrontEnd/Index.html
- `buscadorGlobal (search form)` --conceptually_related_to--> `Hash-based URL routing (#/categoria/producto, #/buscar/q)`  [INFERRED]
  FrontEnd/Index.html → README.md
- `modalProducto (product detail dialog)` --shares_data_with--> `Product object schema (nombre, precio, fotos, descripcion, especificaciones, grupo, zoom, id)`  [INFERRED]
  FrontEnd/Index.html → README.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Config-driven category rendering (menu, footer, search)** — frontend_js_config, readme_rpm_categoria, frontend_index_tabscategorias, frontend_index_pie, frontend_index_buscadorglobal [INFERRED 0.85]
- **URL routing and redirect chain** — index_redirect_script, readme_vercel_redirects, readme_hash_routing, frontend_index_spa_shell [INFERRED 0.85]

## Communities (14 total, 7 thin omitted)

### Community 0 - "Page Shell & Architecture Docs"
Cohesion: 0.12
Nodes (18): buscadorGlobal (search form), lightbox (image dialog), modalProducto (product detail dialog), pie (footer grid), Catalog SPA Shell (FrontEnd/Index.html), tabsCategorias (category tabs nav), toast (status notification), vista (main view container) (+10 more)

### Community 1 - "Routing & UI Helpers"
Cohesion: 0.23
Nodes (12): cerrarProducto(), compartir(), enrutar(), etiqueta(), marcarTabActiva(), mostrarToast(), ocultarModal(), ordenarValores() (+4 more)

### Community 2 - "Product Cards & WhatsApp"
Cohesion: 0.33
Nodes (13): abrirProducto(), ampliar(), categoriasVisibles(), esc(), img(), linkWhatsApp(), listaPrecios(), mensajeProducto() (+5 more)

### Community 3 - "Category Views & Search"
Cohesion: 0.31
Nodes (9): categoria(), normalizar(), normalizarCategoria(), rejilla(), slugify(), vacio(), vistaBusqueda(), pintar() (+1 more)

### Community 4 - "Image Optimization Script"
Cohesion: 0.29
Nodes (3): Image variants _min / _med, main(), procesar()

### Community 5 - "FrontEnd Vercel Config"
Cohesion: 0.50
Nodes (3): redirects, rewrites, trailingSlash

### Community 6 - "Root Vercel Config"
Cohesion: 0.50
Nodes (3): redirects, rewrites, trailingSlash

## Knowledge Gaps
- **11 isolated node(s):** `tabsCategorias (category tabs nav)`, `vista (main view container)`, `pie (footer grid)`, `waFlotante (floating WhatsApp button)`, `lightbox (image dialog)` (+6 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 32 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Catalog SPA Shell (FrontEnd/Index.html)` connect `Page Shell & Architecture Docs` to `Routing & UI Helpers`?**
  _High betweenness centrality (0.163) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `Catalog SPA Shell (FrontEnd/Index.html)` (e.g. with `app.js` and `config.js`) actually correct?**
  _`Catalog SPA Shell (FrontEnd/Index.html)` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `tabsCategorias (category tabs nav)`, `vista (main view container)`, `pie (footer grid)` to the rest of the system?**
  _11 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Page Shell & Architecture Docs` be split into smaller, more focused modules?**
  _Cohesion score 0.11578947368421053 - nodes in this community are weakly interconnected._
- **Why does `RPM.categoria() category registration API` connect `Page Shell & Architecture Docs` to `Routing & UI Helpers`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Why does `Hash-based URL routing (#/categoria/producto, #/buscar/q)` connect `Page Shell & Architecture Docs` to `Routing & UI Helpers`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._