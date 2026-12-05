"""
Genera versiones livianas (WebP) de las fotos del catálogo.

Uso (desde la carpeta RPMCatalogo):
    python tools/optimizar_imagenes.py

Por cada imagen en FrontEnd/Img/ crea:
    FrontEnd/Img/_min/<misma ruta>.webp   -> 600 px  (tarjetas del catálogo)
    FrontEnd/Img/_med/<misma ruta>.webp   -> 1400 px (vista de detalle)

Solo procesa las imágenes nuevas o modificadas, así que se puede correr
cada vez que se agreguen fotos. Si se olvida correrlo, el catálogo usa la
imagen original automáticamente (solo que carga más lento).

Requiere Pillow:  pip install pillow
"""

from pathlib import Path

from PIL import Image, ImageOps

RAIZ = Path(__file__).resolve().parent.parent / "FrontEnd" / "Img"
EXTENSIONES = {".png", ".jpg", ".jpeg", ".webp"}
TAMANOS = {"_min": 600, "_med": 1400}
CALIDAD = 80


def procesar(origen: Path) -> int:
    relativa = origen.relative_to(RAIZ)
    creadas = 0
    for carpeta, ancho_max in TAMANOS.items():
        destino = (RAIZ / carpeta / relativa).with_suffix(".webp")
        if destino.exists() and destino.stat().st_mtime >= origen.stat().st_mtime:
            continue
        destino.parent.mkdir(parents=True, exist_ok=True)
        with Image.open(origen) as img:
            img = ImageOps.exif_transpose(img)
            if img.mode not in ("RGB", "RGBA"):
                img = img.convert("RGBA" if "A" in img.getbands() else "RGB")
            img.thumbnail((ancho_max, ancho_max * 2), Image.LANCZOS)
            img.save(destino, "WEBP", quality=CALIDAD, method=6)
        creadas += 1
    return creadas


def main() -> None:
    fotos = [
        p for p in RAIZ.rglob("*")
        if p.suffix.lower() in EXTENSIONES
        and not any(parte in TAMANOS for parte in p.relative_to(RAIZ).parts)
    ]
    total = sum(procesar(f) for f in fotos)
    print(f"{len(fotos)} fotos revisadas, {total} versiones generadas/actualizadas.")


if __name__ == "__main__":
    main()
