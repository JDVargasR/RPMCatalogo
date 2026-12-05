RPM.categoria({
    slug: 'extras',
    nombre: 'Extras',
    descripcion: 'Herramientas y productos adicionales esenciales para un trabajo ideal.',
    carpeta: 'Extras',
    comunes: {
        material: 'Bi-Metal',
        largo: '152 mm',
        ancho: '19 mm',
        grosor: '1.27 mm',
        dientes: '14 TPI',
    },
    productos: [
        {
            nombre: 'Segueta para corte de tubería',
            precio: 1500,
            fotos: ['SeguetaSola.png'],
            descripcion: 'Segueta bi-metal para corte de tubería.',
        },
        {
            nombre: 'Caja de seguetas para corte de tubería - 25 unidades',
            precio: 32000,
            fotos: ['SeguetaCaja.png'],
            descripcion: 'Caja de seguetas bi-metal para corte de tubería. Incluye 25 unidades.',
            especificaciones: { contenido: '25 unidades' },
        },
    ],
});
