// OCULTA: estos productos son de ejemplo (sin fotos reales y con precios
// de prueba). Cuando tengas los datos reales, reemplázalos y cambia
// `oculta` a false (o borra esa línea).
RPM.categoria({
    slug: 'silenciadores',
    nombre: 'Silenciadores',
    descripcion: 'Silenciadores de excelente rendimiento para tu sistema de escape.',
    carpeta: 'Silenciadores',
    oculta: true,
    productos: [
        {
            nombre: 'Silenciador Deportivo Premium',
            precio: 259.99,
            fotos: ['silenciador1.jpg'],
            descripcion: 'Silenciador de alta performance con reducción de ruido del 40%. Fabricado en acero inoxidable 304.',
            especificaciones: { material: 'Acero Inoxidable 304', diametro: '2 1/2"', largo: '45 cm' },
        },
        {
            nombre: 'Silenciador Turbo Rosca',
            precio: 189.99,
            fotos: ['silenciador2.jpg'],
            descripcion: 'Sistema de escape con entrada de rosca universal. Rendimiento superior con bajo peso.',
            especificaciones: { material: 'Aluminio y Acero', diametro: '2 3/4"', largo: '42 cm' },
        },
        {
            nombre: 'Silenciador Profesional Industrial',
            precio: 329.99,
            fotos: ['silenciador3.jpg'],
            descripcion: 'Silenciador profesional para uso intensivo. Reducción máxima de ruido con flujo optimizado.',
            especificaciones: { material: 'Acero Inoxidable 316', diametro: '3"', largo: '50 cm' },
        },
    ],
});
