RPM.categoria({
    slug: 'accesorios',
    nombre: 'Accesorios',
    descripcion: 'Abrazaderas, secciones en X, roncadores y altoflujos para tu sistema de escape.',
    carpeta: 'Accesorios',
    filtro: 'grupo',
    grupos: ['V-Band', 'Secciones en X', 'Roncadores N1', 'AltoFlujos'],
    comunes: {
        garantia: 'Ante defectos de fábrica',
    },
    productos: [
        // ---------- V-Band ----------
        {
            nombre: 'V-Band 5"',
            grupo: 'V-Band',
            precio: 21000,
            fotos: ['VBands/V_Band5/V_Band5.png', 'VBands/V_Band5/V_Band5Horizontal.png'],
            descripcion: 'Abrazadera V-Band de 5 pulgadas, material de alta calidad para un sellado perfecto en sistemas de escape.',
            especificaciones: { material: 'Acero Inoxidable', diametro: '5"', contenido: '2 anillas y 1 abrazadera' },
        },
        {
            nombre: 'V-Band 4"',
            grupo: 'V-Band',
            precio: 18000,
            fotos: ['VBands/V_Band4/V_Band4.png', 'VBands/V_Band4/V_Band4Horizontal.png'],
            descripcion: 'Abrazadera V-Band de 4 pulgadas, material de alta calidad para un sellado perfecto en sistemas de escape.',
            especificaciones: { material: 'Acero Inoxidable', diametro: '4"', contenido: '2 anillas y 1 abrazadera' },
        },
        {
            nombre: 'V-Band 3"',
            grupo: 'V-Band',
            zoom: 1.35,                       // la abrazadera se ve pequeña en la foto
            precio: 15000,
            fotos: ['VBands/V_Band3/V_Band3.png', 'VBands/V_Band3/V_Band3Horizontal.png'],
            descripcion: 'Abrazadera V-Band de 3 pulgadas, material de alta calidad para un sellado perfecto en sistemas de escape.',
            especificaciones: { material: 'Acero Inoxidable', diametro: '3"', contenido: '2 anillas y 1 abrazadera' },
        },
        {
            nombre: 'V-Band 2 1/2"',
            grupo: 'V-Band',
            zoom: 1.35,                       // la abrazadera se ve pequeña en la foto
            precio: 13000,
            fotos: ['VBands/V_Band212/V_Band212.png', 'VBands/V_Band212/V_Band212Horizontal.png'],
            descripcion: 'Abrazadera V-Band de 2 1/2 pulgadas, material de alta calidad para un sellado perfecto en sistemas de escape.',
            especificaciones: { material: 'Acero Inoxidable', diametro: '2 1/2"', contenido: '2 anillas y 1 abrazadera' },
        },
        {
            nombre: 'V-Band 2 1/4"',
            grupo: 'V-Band',
            zoom: 1.35,                       // la abrazadera se ve pequeña en la foto
            precio: 12500,
            fotos: ['VBands/V_Band214/V_Band214.png', 'VBands/V_Band214/V_Band214Horizontal.png'],
            descripcion: 'Abrazadera V-Band de 2 1/4 pulgadas, material de alta calidad para un sellado perfecto en sistemas de escape.',
            especificaciones: { material: 'Acero Inoxidable', diametro: '2 1/4"', contenido: '2 anillas y 1 abrazadera' },
        },
        {
            nombre: 'V-Band 2"',
            grupo: 'V-Band',
            zoom: 1.35,                       // la abrazadera se ve pequeña en la foto
            precio: 12000,
            fotos: ['VBands/V_Band2/V_Band2.png', 'VBands/V_Band2/V_Band2Horizontal.png'],
            descripcion: 'Abrazadera V-Band de 2 pulgadas, material de alta calidad para un sellado perfecto en sistemas de escape.',
            especificaciones: { material: 'Acero Inoxidable', diametro: '2"', contenido: '2 anillas y 1 abrazadera' },
        },

        // ---------- Secciones en X ----------
        {
            nombre: 'Sección de escape en "X" - 2 1/4"',
            grupo: 'Secciones en X',
            precio: 13000,
            fotos: ['X/214/214Frente.png', 'X/214/214Bocas.png', 'X/214/214Horizontal.png'],
            descripcion: 'Sección en forma de "X" para sistemas de escape, doble entrada y doble salida, fabricada en hierro aluminizado de alta resistencia. Mejora el flujo de gases y el rendimiento del motor.',
            especificaciones: { material: 'Hierro Aluminizado', bocas: '2 1/4"', largo: '12"' },
        },
        {
            nombre: 'Sección de escape en "X" - 2 1/2"',
            grupo: 'Secciones en X',
            precio: 14000,
            fotos: ['X/212/212Frente.png', 'X/212/212Bocas.png', 'X/212/212Horizontal.png'],
            descripcion: 'Sección en forma de "X" para sistemas de escape, doble entrada y doble salida, fabricada en hierro aluminizado de alta resistencia. Mejora el flujo de gases y el rendimiento del motor.',
            especificaciones: { material: 'Hierro Aluminizado', bocas: '2 1/2"', largo: '12"' },
        },
        {
            nombre: 'Sección de escape en "X" - 3"',
            grupo: 'Secciones en X',
            precio: 15000,
            fotos: ['X/3/3Frente.png', 'X/3/3Bocas.png', 'X/3/3Horizontal.png'],
            descripcion: 'Sección en forma de "X" para sistemas de escape, doble entrada y doble salida, fabricada en hierro aluminizado de alta resistencia. Mejora el flujo de gases y el rendimiento del motor.',
            especificaciones: { material: 'Hierro Aluminizado', bocas: '3"', largo: '12"' },
        },

        // ---------- Roncadores N1 ----------
        {
            nombre: 'Roncador estilo N1 Punta Tornasol - Con Tapón',
            grupo: 'Roncadores N1',
            precio: 40000,
            fotos: ['N1/Tornasol/N1THorizontal.png', 'N1/Tornasol/N1TTapon.png', 'N1/Tornasol/N1TVertical.png'],
            descripcion: 'Roncador estilo N1 con tapón para la regulación de sonido y acabado de punta tornasol. Ideal para mejorar la apariencia y el sonido del vehículo.',
            especificaciones: { material: 'Acero Inoxidable con acabado tornasol', bocas: '2 1/2"', cuerpo: '5"', largo: '19"' },
        },
        {
            nombre: 'Roncador estilo N1 Punta Curva - Sin Tapón',
            grupo: 'Roncadores N1',
            precio: 45000,
            fotos: ['N1/Curvo/N1CBoca.png', 'N1/Curvo/N1CHorizontal.png', 'N1/Curvo/N1CVertical.png'],
            // TODO: revisar descripción y material (están copiados del modelo Tornasol)
            descripcion: 'Roncador estilo N1 con tapón para la regulación de sonido y acabado de punta tornasol. Ideal para mejorar la apariencia y el sonido del vehículo.',
            especificaciones: { material: 'Acero Inoxidable con acabado tornasol', bocas: '2 1/2"', cuerpo: '3"', largo: '19"' },
        },

        // ---------- AltoFlujos ----------
        {
            nombre: 'AltoFlujo Inoxidable - 2 1/4"',
            grupo: 'AltoFlujos',
            precio: 28000,
            fotos: ['AltoFlujos/Inoxidables/214/214.png'],
            descripcion: 'AltoFlujo de acero inoxidable, estructura interna igual al MagnaFlow. Ideal para mejorar la apariencia y el sonido del vehículo.',
            especificaciones: { material: 'Acero Inoxidable', bocas: '2 1/4"', cuerpo: '19"' },
        },
        {
            nombre: 'AltoFlujo Inoxidable - 2 1/2"',
            grupo: 'AltoFlujos',
            precio: 28000,
            fotos: ['AltoFlujos/Inoxidables/212/212.png'],
            descripcion: 'AltoFlujo de acero inoxidable, estructura interna igual al MagnaFlow. Ideal para mejorar la apariencia y el sonido del vehículo.',
            especificaciones: { material: 'Acero Inoxidable', bocas: '2 1/2"', cuerpo: '19"' },
        },
        {
            nombre: 'AltoFlujo Aluminizado - 2 1/4"',
            grupo: 'AltoFlujos',
            precio: 21000,
            fotos: ['AltoFlujos/Aluminizados/214/214.png'],
            descripcion: 'AltoFlujo de hierro aluminizado, estructura interna igual al FlowMaster. Ideal para mejorar la apariencia y el sonido del vehículo.',
            especificaciones: { material: 'Hierro Aluminizado', bocas: '2 1/4"', cuerpo: '19"' },
        },
        {
            nombre: 'AltoFlujo Aluminizado - 2 1/2"',
            grupo: 'AltoFlujos',
            precio: 21000,
            fotos: ['AltoFlujos/Aluminizados/212/212.png'],
            descripcion: 'AltoFlujo de hierro aluminizado, estructura interna igual al FlowMaster. Ideal para mejorar la apariencia y el sonido del vehículo.',
            especificaciones: { material: 'Hierro Aluminizado', bocas: '2 1/2"', cuerpo: '19"' },
        },
        {
            nombre: 'AltoFlujo Aluminizado Doble Salida - 2 1/2"',
            grupo: 'AltoFlujos',
            precio: 25000,
            fotos: ['AltoFlujos/Aluminizados/Doble212/Doble212.png'],
            descripcion: 'AltoFlujo de hierro aluminizado doble salida, estructura interna igual al FlowMaster. Ideal para mejorar la apariencia y el sonido del vehículo.',
            especificaciones: { material: 'Hierro Aluminizado', bocas: '2 1/2"', cuerpo: '19"' },
        },
    ],
});
