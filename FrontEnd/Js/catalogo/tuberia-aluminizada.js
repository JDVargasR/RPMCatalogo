// Esta categoría usa la vista "lista": una foto general y una tabla de
// medidas con precio (no tiene fotos por producto).
RPM.categoria({
    slug: 'tuberia-aluminizada',
    nombre: 'Tubería Aluminizada',
    descripcion: 'Tubería redonda de hierro aluminizado de la mejor calidad.',
    carpeta: 'Tuberia',
    vista: 'lista',
    portada: 'TuberiaAluminizada.png',
    comunes: {
        espesor: '1.5 mm',
    },
    productos: [
        { nombre: 'Tubo 1 1/2"', precio: 15000 },
        { nombre: 'Tubo 1 3/4"', precio: 18000 },
        { nombre: 'Tubo 2"', precio: 20000 },
        { nombre: 'Tubo 2 1/4"', precio: 23000 },
        { nombre: 'Tubo 2 1/2"', precio: 25000 },
        { nombre: 'Tubo 3"', precio: 30000 },
        { nombre: 'Tubo 4"', precio: 40000 },
        { nombre: 'Tubo 5"', precio: 45000 },
    ],
});
