// Datos de ejemplo de Primer Peldaño (simulados, modelo v3).
// Los proyectos llevan nombre de edificio, nunca de personas.
// Comunas donde el arriendo de un departamento chico rinde 4,5 % o más bruto (Transsa, 2025):
// Independencia, Quinta Normal, Recoleta y Estación Central.
// 11-nov: y otras zonas para vivir, más caras: Ñuñoa, Santiago, San Miguel, Macul y La Florida.

// Fecha de referencia de la demo: los días para el cierre se cuentan desde aquí,
// para que los números no cambien según el día en que se muestre la app.
var FECHA_REFERENCIA = '2026-11-03';

// tipo: 'conjunto' = compra en grupo (descuento de 3 % desde 5 unidades y 5 % desde 10)
//       'financiamiento' = pie compartido (un departamento a precio de lista; inversionistas ponen el 15 %)
//       'venta' = departamento nuevo terminado, se compra solo (S18-F6). Solo en modo vivir; es el que puede ir sin IVA.
// cupos: compradores que caben en el lote; cuposTomados: los que ya se unieron.
// ufFinanciadas: parte de la participación de 15 % que ya pusieron inversionistas.
// inversionistas (simulado, pie compartido): cuántas personas ya pusieron parte de ese 15 %.
// cierre: fecha en que se cierra el proyecto.
// etapaObra (compra en grupo): 0 excavación, 1 obra gruesa, 2 terminaciones, 3 recepción, 4 escritura (ETAPAS_OBRA).
// entregaEstimada: fecha estimada de entrega del edificio.
// clienteBci (simulado): si la inmobiliaria es deudora o cliente de Bci; se informa en el detalle (conflicto de interés).
// fachada (S16-F7): color del Bci Kit (nombre del token) y pisos del edificio dibujado en la tarjeta.
// recepcionDefinitiva (S22-F4, terminados): fecha de la recepción municipal. IVA cero solo si es antes del 17-oct-2026.
// ds19 (S22-F4): proyecto de integración social del DS19 (simulado).
// grupo (simulado): cuota promedio y meses que lleva ahorrando el grupo, hace cuántos días se unió alguien y cuántos pagaron este mes.
var PROYECTOS = [
  { id: 'mirador-independencia', fachada: { color: 'blue-normal', pisos: 6 }, clienteBci: true, grupo: { cuotaPromedio: 650000, mesesAhorrando: 4, unidoHaceDias: 2, pagaronMes: 5 }, etapaObra: 1, entregaEstimada: '2027-12-15', nombre: 'Edificio Mirador Independencia', comuna: 'Independencia', tipo: 'conjunto',
    cupos: 10, cuposTomados: 6, ufFinanciadas: 0, cierre: '2026-12-15' },
  { id: 'parque-quinta-normal', fachada: { color: 'green-normal', pisos: 5 }, clienteBci: false, grupo: { cuotaPromedio: 600000, mesesAhorrando: 6, unidoHaceDias: 5, pagaronMes: 4 }, etapaObra: 2, entregaEstimada: '2027-06-30', nombre: 'Edificio Parque Quinta Normal', comuna: 'Quinta Normal', tipo: 'conjunto',
    cupos: 8, cuposTomados: 5, ufFinanciadas: 0, cierre: '2027-01-20' },
  { id: 'portal-estacion', fachada: { color: 'gray-semidark', pisos: 7 }, clienteBci: true, grupo: { cuotaPromedio: 450000, mesesAhorrando: 2, unidoHaceDias: 1, pagaronMes: 4 }, etapaObra: 0, entregaEstimada: '2028-03-31', nombre: 'Edificio Portal Estación', comuna: 'Estación Central', tipo: 'conjunto',
    cupos: 10, cuposTomados: 4, ufFinanciadas: 0, cierre: '2027-02-26' },
  { id: 'altos-recoleta', fachada: { color: 'blue-dark', pisos: 5 }, clienteBci: false, grupo: { cuotaPromedio: 700000, mesesAhorrando: 3, unidoHaceDias: 8, pagaronMes: 2 }, etapaObra: 1, entregaEstimada: '2027-10-31', nombre: 'Edificio Altos de Recoleta', comuna: 'Recoleta', tipo: 'conjunto',
    cupos: 10, cuposTomados: 3, ufFinanciadas: 0, cierre: '2026-12-30' },
  // S18-F6: más ejemplos para vivir, al menos 3 por rango. En obra (compra en grupo):
  { id: 'nodo-estacion', fachada: { color: 'blue-80', pisos: 6 }, clienteBci: true, grupo: { cuotaPromedio: 520000, mesesAhorrando: 3, unidoHaceDias: 3, pagaronMes: 4 }, etapaObra: 1, entregaEstimada: '2028-01-31', nombre: 'Edificio Nodo Estación', comuna: 'Estación Central', tipo: 'conjunto',
    cupos: 10, cuposTomados: 5, ufFinanciadas: 0, cierre: '2027-01-15' },
  { id: 'vista-independencia', ds19: true, fachada: { color: 'green-normal', pisos: 5 }, clienteBci: false, grupo: { cuotaPromedio: 480000, mesesAhorrando: 1, unidoHaceDias: 4, pagaronMes: 3 }, etapaObra: 0, entregaEstimada: '2028-05-31', nombre: 'Edificio Vista Independencia', comuna: 'Independencia', tipo: 'conjunto',
    cupos: 8, cuposTomados: 4, ufFinanciadas: 0, cierre: '2027-02-15' },
  { id: 'pasaje-recoleta', ds19: true, fachada: { color: 'gray-semidark', pisos: 4 }, clienteBci: true, grupo: { cuotaPromedio: 380000, mesesAhorrando: 2, unidoHaceDias: 6, pagaronMes: 2 }, etapaObra: 1, entregaEstimada: '2027-11-30', nombre: 'Edificio Pasaje Recoleta', comuna: 'Recoleta', tipo: 'conjunto',
    cupos: 6, cuposTomados: 2, ufFinanciadas: 0, cierre: '2027-01-31' },
  { id: 'terrazas-quinta', fachada: { color: 'blue-normal', pisos: 7 }, clienteBci: false, grupo: { cuotaPromedio: 760000, mesesAhorrando: 5, unidoHaceDias: 1, pagaronMes: 6 }, etapaObra: 2, entregaEstimada: '2027-09-30', nombre: 'Edificio Terrazas Quinta Normal', comuna: 'Quinta Normal', tipo: 'conjunto',
    cupos: 10, cuposTomados: 7, ufFinanciadas: 0, cierre: '2026-12-20' },
  // 9-nov: más opciones para el test con usuarios, sobre todo en los precios más bajos (UF 1.100 a 2.000).
  { id: 'brisas-independencia', ds19: true, recepcionDefinitiva: '2026-06-30', fachada: { color: 'green-dark', pisos: 6 }, clienteBci: true, etapaObra: 4, nombre: 'Edificio Brisas Independencia', comuna: 'Independencia', tipo: 'venta',
    // S39 2.4 (Bárbara): no todos los DS19 son en obra ni en grupo: este está terminado y se compra solo.
    cupos: 1, cuposTomados: 0, ufFinanciadas: 0, cierre: null },
  { id: 'andes-estacion', fachada: { color: 'blue-dark', pisos: 8 }, clienteBci: false, grupo: { cuotaPromedio: 420000, mesesAhorrando: 3, unidoHaceDias: 4, pagaronMes: 3 }, etapaObra: 1, entregaEstimada: '2027-12-31', nombre: 'Edificio Mirador Los Andes', comuna: 'Estación Central', tipo: 'conjunto',
    cupos: 8, cuposTomados: 4, ufFinanciadas: 0, cierre: '2027-01-25' },
  { id: 'cumbres-quinta', fachada: { color: 'blue-80', pisos: 5 }, clienteBci: true, grupo: { cuotaPromedio: 470000, mesesAhorrando: 4, unidoHaceDias: 3, pagaronMes: 4 }, etapaObra: 1, entregaEstimada: '2027-11-30', nombre: 'Edificio Cumbres de Quinta Normal', comuna: 'Quinta Normal', tipo: 'conjunto',
    cupos: 10, cuposTomados: 6, ufFinanciadas: 0, cierre: '2027-01-10' },
  { id: 'mapocho-recoleta', fachada: { color: 'gray-semidark', pisos: 6 }, clienteBci: false, grupo: { cuotaPromedio: 560000, mesesAhorrando: 2, unidoHaceDias: 6, pagaronMes: 3 }, etapaObra: 0, entregaEstimada: '2028-02-29', nombre: 'Edificio Ribera Mapocho', comuna: 'Recoleta', tipo: 'conjunto',
    cupos: 8, cuposTomados: 3, ufFinanciadas: 0, cierre: '2027-02-28' },
  // Terminados (se compran solos, se entregan al firmar):
  { id: 'acacias-quinta', recepcionDefinitiva: '2026-08-20', fachada: { color: 'green-dark', pisos: 5 }, clienteBci: true, etapaObra: 4, nombre: 'Edificio Las Acacias', comuna: 'Quinta Normal', tipo: 'venta',
    cupos: 1, cuposTomados: 0, ufFinanciadas: 0, cierre: null },
  { id: 'aromos-estacion', recepcionDefinitiva: '2026-09-30', fachada: { color: 'blue-dark', pisos: 4 }, clienteBci: false, etapaObra: 4, nombre: 'Edificio Los Aromos', comuna: 'Estación Central', tipo: 'venta',
    cupos: 1, cuposTomados: 0, ufFinanciadas: 0, cierre: null },
  { id: 'cerezos-recoleta', ds19: true, recepcionDefinitiva: '2026-11-05', fachada: { color: 'gray-dark', pisos: 4 }, clienteBci: true, etapaObra: 4, nombre: 'Edificio Los Cerezos', comuna: 'Recoleta', tipo: 'venta',
    cupos: 1, cuposTomados: 0, ufFinanciadas: 0, cierre: null },
  { id: 'robles-independencia', recepcionDefinitiva: '2026-06-15', fachada: { color: 'blue-80', pisos: 6 }, clienteBci: false, etapaObra: 4, nombre: 'Edificio Los Robles', comuna: 'Independencia', tipo: 'venta',
    cupos: 1, cuposTomados: 0, ufFinanciadas: 0, cierre: null },
  { id: 'olivos-estacion', recepcionDefinitiva: '2026-07-10', fachada: { color: 'green-normal', pisos: 5 }, clienteBci: false, etapaObra: 4, nombre: 'Edificio Los Olivos', comuna: 'Estación Central', tipo: 'venta',
    cupos: 1, cuposTomados: 0, ufFinanciadas: 0, cierre: null },
  { id: 'quillayes-independencia', ds19: true, recepcionDefinitiva: '2026-10-01', fachada: { color: 'gray-semidark', pisos: 4 }, clienteBci: true, etapaObra: 4, nombre: 'Edificio Los Quillayes', comuna: 'Independencia', tipo: 'venta',
    cupos: 1, cuposTomados: 0, ufFinanciadas: 0, cierre: null },
  { id: 'boldos-quinta', recepcionDefinitiva: '2026-11-02', fachada: { color: 'blue-normal', pisos: 6 }, clienteBci: false, etapaObra: 4, nombre: 'Edificio Los Boldos', comuna: 'Quinta Normal', tipo: 'venta',
    cupos: 1, cuposTomados: 0, ufFinanciadas: 0, cierre: null },
  { id: 'plaza-estacion', fachada: { color: 'green-dark', pisos: 4 }, clienteBci: false, nombre: 'Edificio Plaza Estación', comuna: 'Estación Central', tipo: 'financiamiento',
    cupos: 1, cuposTomados: 0, ufFinanciadas: 108, inversionistas: 6, cierre: '2027-02-10' },
  { id: 'jardin-independencia', fachada: { color: 'blue-80', pisos: 4 }, clienteBci: true, nombre: 'Edificio Jardín Independencia', comuna: 'Independencia', tipo: 'financiamiento',
    cupos: 1, cuposTomados: 0, ufFinanciadas: 220.5, inversionistas: 11, cierre: '2027-01-31' },
  { id: 'barrio-recoleta', fachada: { color: 'gray-dark', pisos: 6 }, clienteBci: false, nombre: 'Edificio Barrio Recoleta', comuna: 'Recoleta', tipo: 'financiamiento',
    cupos: 1, cuposTomados: 0, ufFinanciadas: 175.5, inversionistas: 9, cierre: '2027-03-15' },
  { id: 'ribera-recoleta', fachada: { color: 'blue-normal', pisos: 5 }, clienteBci: true, nombre: 'Edificio Ribera Recoleta', comuna: 'Recoleta', tipo: 'financiamiento',
    cupos: 1, cuposTomados: 0, ufFinanciadas: 93.75, inversionistas: 5, cierre: '2027-02-28' },
  { id: 'esquina-quinta', fachada: { color: 'green-normal', pisos: 4 }, clienteBci: false, nombre: 'Edificio Esquina Quinta Normal', comuna: 'Quinta Normal', tipo: 'financiamiento',
    cupos: 1, cuposTomados: 0, ufFinanciadas: 144, inversionistas: 7, cierre: '2027-02-15' },
  { id: 'vista-andes-independencia', fachada: { color: 'gray-dark', pisos: 7 }, clienteBci: true, nombre: 'Edificio Vista Andes', comuna: 'Independencia', tipo: 'financiamiento',
    cupos: 1, cuposTomados: 0, ufFinanciadas: 132, inversionistas: 6, cierre: '2027-03-31' },
  // 11-nov: más zonas y precios más altos (UF 2.100 a 4.000). Precio por m² según NielsenIQ-GfK 2024:
  // Ñuñoa ≈ UF 89, Santiago ≈ UF 84, Macul ≈ UF 73, La Florida ≈ UF 72, San Miguel ≈ UF 71.
  { id: 'plaza-nunoa', fachada: { color: 'blue-dark', pisos: 8 }, clienteBci: true, grupo: { cuotaPromedio: 980000, mesesAhorrando: 3, unidoHaceDias: 2, pagaronMes: 5 }, etapaObra: 1, entregaEstimada: '2028-02-28', nombre: 'Edificio Plaza Ñuñoa', comuna: 'Ñuñoa', tipo: 'conjunto',
    cupos: 10, cuposTomados: 6, ufFinanciadas: 0, cierre: '2027-02-15' },
  { id: 'parque-nunoa', recepcionDefinitiva: '2026-09-15', fachada: { color: 'green-dark', pisos: 7 }, clienteBci: false, etapaObra: 4, nombre: 'Edificio Parque Juan XXIII', comuna: 'Ñuñoa', tipo: 'venta',
    cupos: 1, cuposTomados: 0, ufFinanciadas: 0, cierre: null },
  { id: 'santa-lucia-centro', fachada: { color: 'gray-semidark', pisos: 12 }, clienteBci: true, grupo: { cuotaPromedio: 640000, mesesAhorrando: 4, unidoHaceDias: 1, pagaronMes: 6 }, etapaObra: 2, entregaEstimada: '2027-10-31', nombre: 'Edificio Mirador Santa Lucía', comuna: 'Santiago', tipo: 'conjunto',
    cupos: 10, cuposTomados: 7, ufFinanciadas: 0, cierre: '2027-01-20' },
  { id: 'alameda-centro', recepcionDefinitiva: '2026-05-20', fachada: { color: 'blue-normal', pisos: 14 }, clienteBci: true, etapaObra: 4, nombre: 'Edificio Alameda Centro', comuna: 'Santiago', tipo: 'venta',
    cupos: 1, cuposTomados: 0, ufFinanciadas: 0, cierre: null },
  { id: 'barrio-brasil', fachada: { color: 'gray-dark', pisos: 9 }, clienteBci: false, nombre: 'Edificio Barrio Brasil', comuna: 'Santiago', tipo: 'financiamiento',
    cupos: 1, cuposTomados: 0, ufFinanciadas: 150, inversionistas: 8, cierre: '2027-02-05' },
  { id: 'gran-avenida-sm', fachada: { color: 'blue-80', pisos: 10 }, clienteBci: false, grupo: { cuotaPromedio: 820000, mesesAhorrando: 2, unidoHaceDias: 4, pagaronMes: 3 }, etapaObra: 0, entregaEstimada: '2028-05-31', nombre: 'Edificio Gran Avenida', comuna: 'San Miguel', tipo: 'conjunto',
    cupos: 8, cuposTomados: 4, ufFinanciadas: 0, cierre: '2027-03-10' },
  { id: 'llano-sm', recepcionDefinitiva: '2026-10-30', fachada: { color: 'green-normal', pisos: 8 }, clienteBci: true, etapaObra: 4, nombre: 'Edificio El Llano', comuna: 'San Miguel', tipo: 'venta',
    cupos: 1, cuposTomados: 0, ufFinanciadas: 0, cierre: null },
  { id: 'quilin-macul', fachada: { color: 'green-dark', pisos: 9 }, clienteBci: true, grupo: { cuotaPromedio: 760000, mesesAhorrando: 5, unidoHaceDias: 3, pagaronMes: 7 }, etapaObra: 2, entregaEstimada: '2027-08-31', nombre: 'Edificio Parque Quilín', comuna: 'Macul', tipo: 'conjunto',
    cupos: 10, cuposTomados: 8, ufFinanciadas: 0, cierre: '2026-12-30' },
  { id: 'campus-macul', recepcionDefinitiva: '2026-04-10', fachada: { color: 'blue-dark', pisos: 6 }, clienteBci: false, etapaObra: 4, nombre: 'Edificio Campus Macul', comuna: 'Macul', tipo: 'venta',
    cupos: 1, cuposTomados: 0, ufFinanciadas: 0, cierre: null },
  { id: 'vicuna-florida', fachada: { color: 'gray-semidark', pisos: 11 }, clienteBci: false, grupo: { cuotaPromedio: 840000, mesesAhorrando: 3, unidoHaceDias: 5, pagaronMes: 4 }, etapaObra: 1, entregaEstimada: '2028-01-31', nombre: 'Edificio Vicuña Mackenna Sur', comuna: 'La Florida', tipo: 'conjunto',
    cupos: 10, cuposTomados: 5, ufFinanciadas: 0, cierre: '2027-02-28' },
  { id: 'plaza-florida', fachada: { color: 'blue-normal', pisos: 7 }, clienteBci: true, nombre: 'Edificio Plaza La Florida', comuna: 'La Florida', tipo: 'financiamiento',
    cupos: 1, cuposTomados: 0, ufFinanciadas: 210, inversionistas: 10, cierre: '2027-01-15' },
  // 29-nov (Bárbara): rango de UF 4.000 a 5.000 (≈ $164 a $205 millones), lo que cuesta algo bueno para un profesional.
  // Precio por m² de referencia (supuesto de diseño): Providencia ≈ UF 95, Ñuñoa ≈ UF 85, Las Condes ≈ UF 110.
  { id: 'jardin-providencia', fachada: { color: 'blue-dark', pisos: 10 }, clienteBci: true, grupo: { cuotaPromedio: 1100000, mesesAhorrando: 3, unidoHaceDias: 2, pagaronMes: 4 }, etapaObra: 1, entregaEstimada: '2028-03-31', nombre: 'Edificio Jardín Providencia', comuna: 'Providencia', tipo: 'conjunto',
    cupos: 10, cuposTomados: 5, ufFinanciadas: 0, cierre: '2027-02-20' },
  { id: 'irarrazaval-nunoa', recepcionDefinitiva: '2026-08-15', fachada: { color: 'green-dark', pisos: 8 }, clienteBci: false, etapaObra: 4, nombre: 'Edificio Parque Irarrázaval', comuna: 'Ñuñoa', tipo: 'venta',
    cupos: 1, cuposTomados: 0, ufFinanciadas: 0, cierre: null },
  { id: 'apoquindo-condes', fachada: { color: 'gray-dark', pisos: 12 }, clienteBci: true, grupo: { cuotaPromedio: 1200000, mesesAhorrando: 2, unidoHaceDias: 4, pagaronMes: 3 }, etapaObra: 0, entregaEstimada: '2028-06-30', nombre: 'Edificio Vista Apoquindo', comuna: 'Las Condes', tipo: 'conjunto',
    cupos: 8, cuposTomados: 4, ufFinanciadas: 0, cierre: '2027-03-15' }
];

// Departamentos disponibles de cada proyecto (los que aún no tienen comprador).
// arriendoEstimadoIA: arriendo mensual bruto estimado por la IA, en pesos. En la demo son valores
// precalculados por comuna y tipología, y origenArriendo lo dice.
var ORIGEN_ARRIENDO = 'estimación IA (demo)';
var DEPARTAMENTOS = [
  // Mirador Independencia (lote de 10, 5 % de descuento): rinde 4,0 % a 4,1 % neto
  { id: 'mi-401', proyectoId: 'mirador-independencia', comuna: 'Independencia', piso: 4, m2: 48, dormitorios: 2, banos: 1, listaUF: 2500, arriendoEstimadoIA: 395000, origenArriendo: ORIGEN_ARRIENDO },
  { id: 'mi-603', proyectoId: 'mirador-independencia', comuna: 'Independencia', piso: 6, m2: 48, dormitorios: 2, banos: 1, listaUF: 2500, arriendoEstimadoIA: 400000, origenArriendo: ORIGEN_ARRIENDO },
  { id: 'mi-805', proyectoId: 'mirador-independencia', comuna: 'Independencia', piso: 8, m2: 48, dormitorios: 2, banos: 1, listaUF: 2500, arriendoEstimadoIA: 400000, origenArriendo: ORIGEN_ARRIENDO },
  { id: 'mi-1102', proyectoId: 'mirador-independencia', comuna: 'Independencia', piso: 11, m2: 48, dormitorios: 2, banos: 1, listaUF: 2500, arriendoEstimadoIA: 405000, origenArriendo: ORIGEN_ARRIENDO },
  // Parque Quinta Normal (lote de 8, 3 % de descuento): 1 dormitorio, rinde 4,0 % neto
  { id: 'pq-302', proyectoId: 'parque-quinta-normal', comuna: 'Quinta Normal', piso: 3, m2: 38, dormitorios: 1, banos: 1, listaUF: 1750, arriendoEstimadoIA: 280000, origenArriendo: ORIGEN_ARRIENDO },
  { id: 'pq-704', proyectoId: 'parque-quinta-normal', comuna: 'Quinta Normal', piso: 7, m2: 38, dormitorios: 1, banos: 1, listaUF: 1750, arriendoEstimadoIA: 280000, origenArriendo: ORIGEN_ARRIENDO },
  { id: 'pq-1201', proyectoId: 'parque-quinta-normal', comuna: 'Quinta Normal', piso: 12, m2: 38, dormitorios: 1, banos: 1, listaUF: 1750, arriendoEstimadoIA: 285000, origenArriendo: ORIGEN_ARRIENDO },
  // Portal Estación (lote de 10, 5 % de descuento): estudios, rinden 4,0 % neto
  { id: 'pt-208', proyectoId: 'portal-estacion', comuna: 'Estación Central', piso: 2, m2: 22, dormitorios: 0, banos: 1, listaUF: 1200, arriendoEstimadoIA: 190000, origenArriendo: ORIGEN_ARRIENDO },
  { id: 'pt-715', proyectoId: 'portal-estacion', comuna: 'Estación Central', piso: 7, m2: 22, dormitorios: 0, banos: 1, listaUF: 1200, arriendoEstimadoIA: 195000, origenArriendo: ORIGEN_ARRIENDO },
  // Altos de Recoleta: rinde menos de 3,9 % neto (la IA lo saca en modo arrendar)
  { id: 'ar-502', proyectoId: 'altos-recoleta', comuna: 'Recoleta', piso: 5, m2: 52, dormitorios: 2, banos: 2, listaUF: 2600, arriendoEstimadoIA: 345000, origenArriendo: ORIGEN_ARRIENDO },
  { id: 'ar-901', proyectoId: 'altos-recoleta', comuna: 'Recoleta', piso: 9, m2: 52, dormitorios: 2, banos: 2, listaUF: 2600, arriendoEstimadoIA: 350000, origenArriendo: ORIGEN_ARRIENDO },
  // S18-F6: nuevos para vivir (arriendo estimado igual que el resto, para comparar)
  { id: 'ne-504', proyectoId: 'nodo-estacion', comuna: 'Estación Central', piso: 5, m2: 44, dormitorios: 2, banos: 1, listaUF: 2150, arriendoEstimadoIA: 330000, origenArriendo: ORIGEN_ARRIENDO },
  { id: 'vi-302', proyectoId: 'vista-independencia', comuna: 'Independencia', piso: 3, m2: 40, dormitorios: 1, banos: 1, listaUF: 1900, arriendoEstimadoIA: 290000, origenArriendo: ORIGEN_ARRIENDO },
  { id: 'pr-201', proyectoId: 'pasaje-recoleta', comuna: 'Recoleta', piso: 2, m2: 34, dormitorios: 1, banos: 1, listaUF: 1450, arriendoEstimadoIA: 220000, origenArriendo: ORIGEN_ARRIENDO },
  { id: 'tq-603', proyectoId: 'terrazas-quinta', comuna: 'Quinta Normal', piso: 6, m2: 56, dormitorios: 2, banos: 2, listaUF: 2800, arriendoEstimadoIA: 430000, origenArriendo: ORIGEN_ARRIENDO },
  { id: 'ac-402', proyectoId: 'acacias-quinta', comuna: 'Quinta Normal', piso: 4, m2: 46, dormitorios: 2, banos: 1, listaUF: 2300, arriendoEstimadoIA: 370000, origenArriendo: ORIGEN_ARRIENDO },
  { id: 'ae-305', proyectoId: 'aromos-estacion', comuna: 'Estación Central', piso: 3, m2: 36, dormitorios: 1, banos: 1, listaUF: 1650, arriendoEstimadoIA: 270000, origenArriendo: ORIGEN_ARRIENDO },
  { id: 'cr-203', proyectoId: 'cerezos-recoleta', comuna: 'Recoleta', piso: 2, m2: 32, dormitorios: 1, banos: 1, listaUF: 1300, arriendoEstimadoIA: 205000, origenArriendo: ORIGEN_ARRIENDO },
  { id: 'ri-506', proyectoId: 'robles-independencia', comuna: 'Independencia', piso: 5, m2: 54, dormitorios: 2, banos: 2, listaUF: 2700, arriendoEstimadoIA: 410000, origenArriendo: ORIGEN_ARRIENDO },
  // Pie compartido: un departamento por proyecto
  { id: 'pe-601', proyectoId: 'plaza-estacion', comuna: 'Estación Central', piso: 6, m2: 22, dormitorios: 0, banos: 1, listaUF: 1200, arriendoEstimadoIA: 200000, origenArriendo: ORIGEN_ARRIENDO },
  { id: 'ji-303', proyectoId: 'jardin-independencia', comuna: 'Independencia', piso: 3, m2: 50, dormitorios: 2, banos: 1, listaUF: 2450, arriendoEstimadoIA: 410000, origenArriendo: ORIGEN_ARRIENDO },
  // Barrio Recoleta: rinde menos de 3,9 % neto
  { id: 'br-1004', proyectoId: 'barrio-recoleta', comuna: 'Recoleta', piso: 10, m2: 40, dormitorios: 1, banos: 1, listaUF: 1950, arriendoEstimadoIA: 275000, origenArriendo: ORIGEN_ARRIENDO },
  // 9-nov: departamentos de los proyectos nuevos (uno por proyecto).
  { id: 'bi-305', proyectoId: 'brisas-independencia', comuna: 'Independencia', piso: 3, m2: 21, dormitorios: 0, banos: 1, listaUF: 1100, arriendoEstimadoIA: 175000, origenArriendo: ORIGEN_ARRIENDO },
  { id: 'ma-402', proyectoId: 'andes-estacion', comuna: 'Estación Central', piso: 4, m2: 30, dormitorios: 1, banos: 1, listaUF: 1350, arriendoEstimadoIA: 215000, origenArriendo: ORIGEN_ARRIENDO },
  { id: 'cq-207', proyectoId: 'cumbres-quinta', comuna: 'Quinta Normal', piso: 2, m2: 33, dormitorios: 1, banos: 1, listaUF: 1550, arriendoEstimadoIA: 245000, origenArriendo: ORIGEN_ARRIENDO },
  { id: 'rm-604', proyectoId: 'mapocho-recoleta', comuna: 'Recoleta', piso: 6, m2: 42, dormitorios: 2, banos: 1, listaUF: 2000, arriendoEstimadoIA: 325000, origenArriendo: ORIGEN_ARRIENDO },
  { id: 'lo-204', proyectoId: 'olivos-estacion', comuna: 'Estación Central', piso: 2, m2: 24, dormitorios: 0, banos: 1, listaUF: 1150, arriendoEstimadoIA: 195000, origenArriendo: ORIGEN_ARRIENDO },
  { id: 'lq-301', proyectoId: 'quillayes-independencia', comuna: 'Independencia', piso: 3, m2: 35, dormitorios: 1, banos: 1, listaUF: 1500, arriendoEstimadoIA: 245000, origenArriendo: ORIGEN_ARRIENDO },
  { id: 'lb-503', proyectoId: 'boldos-quinta', comuna: 'Quinta Normal', piso: 5, m2: 44, dormitorios: 2, banos: 1, listaUF: 2100, arriendoEstimadoIA: 340000, origenArriendo: ORIGEN_ARRIENDO },
  { id: 'rr-402', proyectoId: 'ribera-recoleta', comuna: 'Recoleta', piso: 4, m2: 24, dormitorios: 0, banos: 1, listaUF: 1250, arriendoEstimadoIA: 210000, origenArriendo: ORIGEN_ARRIENDO },
  { id: 'eq-302', proyectoId: 'esquina-quinta', comuna: 'Quinta Normal', piso: 3, m2: 34, dormitorios: 1, banos: 1, listaUF: 1600, arriendoEstimadoIA: 265000, origenArriendo: ORIGEN_ARRIENDO },
  { id: 'va-605', proyectoId: 'vista-andes-independencia', comuna: 'Independencia', piso: 6, m2: 46, dormitorios: 2, banos: 1, listaUF: 2200, arriendoEstimadoIA: 365000, origenArriendo: ORIGEN_ARRIENDO },
  // 11-nov: departamentos de las zonas nuevas (arriendo estimado ≈ 4,4 % bruto al año).
  { id: 'pn-403', proyectoId: 'plaza-nunoa', comuna: 'Ñuñoa', piso: 4, m2: 36, dormitorios: 1, banos: 1, listaUF: 3200, arriendoEstimadoIA: 480000, origenArriendo: ORIGEN_ARRIENDO },
  { id: 'pn-807', proyectoId: 'plaza-nunoa', comuna: 'Ñuñoa', piso: 8, m2: 45, dormitorios: 2, banos: 1, listaUF: 4000, arriendoEstimadoIA: 600000, origenArriendo: ORIGEN_ARRIENDO },
  { id: 'pj-502', proyectoId: 'parque-nunoa', comuna: 'Ñuñoa', piso: 5, m2: 38, dormitorios: 1, banos: 1, listaUF: 3380, arriendoEstimadoIA: 510000, origenArriendo: ORIGEN_ARRIENDO },
  { id: 'sl-904', proyectoId: 'santa-lucia-centro', comuna: 'Santiago', piso: 9, m2: 26, dormitorios: 0, banos: 1, listaUF: 2180, arriendoEstimadoIA: 330000, origenArriendo: ORIGEN_ARRIENDO },
  { id: 'sl-1106', proyectoId: 'santa-lucia-centro', comuna: 'Santiago', piso: 11, m2: 34, dormitorios: 1, banos: 1, listaUF: 2860, arriendoEstimadoIA: 430000, origenArriendo: ORIGEN_ARRIENDO },
  { id: 'ac-1201', proyectoId: 'alameda-centro', comuna: 'Santiago', piso: 12, m2: 32, dormitorios: 1, banos: 1, listaUF: 2690, arriendoEstimadoIA: 405000, origenArriendo: ORIGEN_ARRIENDO },
  { id: 'bb-603', proyectoId: 'barrio-brasil', comuna: 'Santiago', piso: 6, m2: 25, dormitorios: 0, banos: 1, listaUF: 2100, arriendoEstimadoIA: 315000, origenArriendo: ORIGEN_ARRIENDO },
  { id: 'ga-305', proyectoId: 'gran-avenida-sm', comuna: 'San Miguel', piso: 3, m2: 40, dormitorios: 1, banos: 1, listaUF: 2840, arriendoEstimadoIA: 430000, origenArriendo: ORIGEN_ARRIENDO },
  { id: 'ga-902', proyectoId: 'gran-avenida-sm', comuna: 'San Miguel', piso: 9, m2: 52, dormitorios: 2, banos: 2, listaUF: 3690, arriendoEstimadoIA: 555000, origenArriendo: ORIGEN_ARRIENDO },
  { id: 'll-704', proyectoId: 'llano-sm', comuna: 'San Miguel', piso: 7, m2: 50, dormitorios: 2, banos: 2, listaUF: 3550, arriendoEstimadoIA: 535000, origenArriendo: ORIGEN_ARRIENDO },
  { id: 'pq-506', proyectoId: 'quilin-macul', comuna: 'Macul', piso: 5, m2: 38, dormitorios: 1, banos: 1, listaUF: 2770, arriendoEstimadoIA: 415000, origenArriendo: ORIGEN_ARRIENDO },
  { id: 'pq-801', proyectoId: 'quilin-macul', comuna: 'Macul', piso: 8, m2: 48, dormitorios: 2, banos: 2, listaUF: 3500, arriendoEstimadoIA: 525000, origenArriendo: ORIGEN_ARRIENDO },
  { id: 'cm-402', proyectoId: 'campus-macul', comuna: 'Macul', piso: 4, m2: 40, dormitorios: 1, banos: 1, listaUF: 2920, arriendoEstimadoIA: 440000, origenArriendo: ORIGEN_ARRIENDO },
  { id: 'vm-605', proyectoId: 'vicuna-florida', comuna: 'La Florida', piso: 6, m2: 50, dormitorios: 2, banos: 2, listaUF: 3600, arriendoEstimadoIA: 540000, origenArriendo: ORIGEN_ARRIENDO },
  { id: 'vm-1003', proyectoId: 'vicuna-florida', comuna: 'La Florida', piso: 10, m2: 55, dormitorios: 2, banos: 2, listaUF: 3960, arriendoEstimadoIA: 595000, origenArriendo: ORIGEN_ARRIENDO },
  { id: 'pf-301', proyectoId: 'plaza-florida', comuna: 'La Florida', piso: 3, m2: 42, dormitorios: 1, banos: 1, listaUF: 3020, arriendoEstimadoIA: 455000, origenArriendo: ORIGEN_ARRIENDO },
  { id: 'jp-604', proyectoId: 'jardin-providencia', comuna: 'Providencia', piso: 6, m2: 46, dormitorios: 2, banos: 1, listaUF: 4400, arriendoEstimadoIA: 630000, origenArriendo: ORIGEN_ARRIENDO },
  { id: 'jp-902', proyectoId: 'jardin-providencia', comuna: 'Providencia', piso: 9, m2: 51, dormitorios: 2, banos: 2, listaUF: 4850, arriendoEstimadoIA: 695000, origenArriendo: ORIGEN_ARRIENDO },
  { id: 'ir-503', proyectoId: 'irarrazaval-nunoa', comuna: 'Ñuñoa', piso: 5, m2: 54, dormitorios: 2, banos: 2, listaUF: 4600, arriendoEstimadoIA: 695000, origenArriendo: ORIGEN_ARRIENDO },
  { id: 'va-1102', proyectoId: 'apoquindo-condes', comuna: 'Las Condes', piso: 11, m2: 45, dormitorios: 2, banos: 2, listaUF: 4950, arriendoEstimadoIA: 710000, origenArriendo: ORIGEN_ARRIENDO }
];

// S22-F4: departamentos usados de ejemplo para el crédito de siempre (Bci presta el 80 %, sin subsidio a la tasa,
// sin garantía ni IVA cero; sirve el DS1 si cumple el tope). dfl2: si el departamento tiene el beneficio DFL-2.
var USADOS = [
  { id: 'us-indep-1', comuna: 'Independencia', anio: 2012, m2: 52, dormitorios: 2, banos: 1, listaUF: 2300, dfl2: true },
  { id: 'us-quinta-1', comuna: 'Quinta Normal', anio: 2008, m2: 45, dormitorios: 2, banos: 1, listaUF: 1900, dfl2: true },
  { id: 'us-recoleta-1', comuna: 'Recoleta', anio: 2015, m2: 36, dormitorios: 1, banos: 1, listaUF: 1600, dfl2: false },
  { id: 'us-estacion-1', comuna: 'Estación Central', anio: 2017, m2: 30, dormitorios: 1, banos: 1, listaUF: 1450, dfl2: true },
  { id: 'us-estacion-2', comuna: 'Estación Central', anio: 2014, m2: 26, dormitorios: 0, banos: 1, listaUF: 1150, dfl2: true },
  { id: 'us-indep-2', comuna: 'Independencia', anio: 2010, m2: 34, dormitorios: 1, banos: 1, listaUF: 1400, dfl2: true },
  { id: 'us-recoleta-2', comuna: 'Recoleta', anio: 2005, m2: 50, dormitorios: 2, banos: 1, listaUF: 2000, dfl2: true },
  { id: 'us-quinta-2', comuna: 'Quinta Normal', anio: 2019, m2: 48, dormitorios: 2, banos: 2, listaUF: 2450, dfl2: false }
];

// 9-nov: arriendo con opción de compra (propuesta Bci). Departamentos terminados: te mudas al firmar el contrato.
// Un socio de Bci es dueño mientras arriendas; el precio de compra queda fijo en UF. Nombres de edificio, nunca de personas.
// arriendoEstimadoIA: arriendo de mercado, igual que en el resto de los departamentos.
var ARRIENDOS_OPCION = [
  { id: 'ao-maitenes', nombre: 'Edificio Los Maitenes', comuna: 'Independencia', anio: 2025, piso: 7, m2: 44, dormitorios: 2, banos: 1, listaUF: 2200, arriendoEstimadoIA: 360000, origenArriendo: ORIGEN_ARRIENDO },
  { id: 'ao-brisas', nombre: 'Edificio Brisas de Recoleta', comuna: 'Recoleta', anio: 2026, piso: 4, m2: 36, dormitorios: 1, banos: 1, listaUF: 1650, arriendoEstimadoIA: 270000, origenArriendo: ORIGEN_ARRIENDO },
  { id: 'ao-alameda', nombre: 'Edificio Alameda Poniente', comuna: 'Estación Central', anio: 2025, piso: 12, m2: 28, dormitorios: 0, banos: 1, listaUF: 1350, arriendoEstimadoIA: 230000, origenArriendo: ORIGEN_ARRIENDO },
  { id: 'ao-lilas', nombre: 'Edificio Las Lilas', comuna: 'Quinta Normal', anio: 2026, piso: 3, m2: 50, dormitorios: 2, banos: 2, listaUF: 2450, arriendoEstimadoIA: 390000, origenArriendo: ORIGEN_ARRIENDO },
  { id: 'ao-palmas', nombre: 'Edificio Las Palmas', comuna: 'Recoleta', anio: 2025, piso: 5, m2: 24, dormitorios: 0, banos: 1, listaUF: 1150, arriendoEstimadoIA: 200000, origenArriendo: ORIGEN_ARRIENDO },
  { id: 'ao-pimientos', nombre: 'Edificio Los Pimientos', comuna: 'Independencia', anio: 2026, piso: 8, m2: 33, dormitorios: 1, banos: 1, listaUF: 1450, arriendoEstimadoIA: 240000, origenArriendo: ORIGEN_ARRIENDO },
  { id: 'ao-castanos', nombre: 'Edificio Los Castaños', comuna: 'Quinta Normal', anio: 2025, piso: 2, m2: 35, dormitorios: 1, banos: 1, listaUF: 1550, arriendoEstimadoIA: 255000, origenArriendo: ORIGEN_ARRIENDO }
];

function departamentosDe(proyectoId) {
  return DEPARTAMENTOS.filter(function (d) { return d.proyectoId === proyectoId; });
}

function buscarProyecto(id) {
  for (var i = 0; i < PROYECTOS.length; i++) if (PROYECTOS[i].id === id) return PROYECTOS[i];
  return null;
}

// S26: Cómo es vivir ahí. Referencias de cada comuna (no del edificio); se revisan en el mapa.
var BARRIOS = {
  'Independencia': { metro: 'Línea 3: Hospitales y Plaza Chacabuco', salud: 'Hospital Clínico de la U. de Chile y Hospital San José', verde: 'Plaza Chacabuco', vida: 'La Vega Central y Patronato, a pocas cuadras' },
  'Recoleta': { metro: 'Línea 2: Cerro Blanco, Cementerios y Einstein', salud: 'Clínica Dávila', verde: 'Cerro Blanco y el Parque Metropolitano', vida: 'Barrio Patronato y La Vega Central' },
  'Estación Central': { metro: 'Línea 1: Estación Central y Universidad de Santiago; trenes en la estación', salud: 'Centros de salud de la comuna', verde: 'Parque Quinta Normal, cerca', vida: 'Universidad de Santiago y comercio de Alameda' },
  'Quinta Normal': { metro: 'Línea 5: Gruta de Lourdes, Blanqueado y Quinta Normal', salud: 'Centros de salud de la comuna', verde: 'Parque Quinta Normal', vida: 'Museos del parque y ferias libres' },
  'Ñuñoa': { metro: 'Líneas 3 y 6: Plaza Egaña, Ñuñoa y Estadio Nacional', salud: 'Centros de salud de la comuna', verde: 'Parque Juan XXIII', vida: 'Plaza Ñuñoa, cafés y teatros' },
  'Santiago': { metro: 'Líneas 1, 2, 3 y 5: varias estaciones en el centro', salud: 'Posta Central y Hospital San Borja Arriarán', verde: 'Cerro Santa Lucía y Parque Forestal', vida: 'Barrio Lastarria, Barrio Brasil y comercio del centro' },
  'San Miguel': { metro: 'Línea 2: El Llano, San Miguel y Lo Vial', salud: 'Hospital Barros Luco', verde: 'Parque El Llano Subercaseaux', vida: 'Gran Avenida y el Museo a Cielo Abierto' },
  'Macul': { metro: 'Línea 4: Macul y Quilín; Línea 6: Los Presidentes', salud: 'Centros de salud de la comuna', verde: 'Parque Macul y Cerro San Cristóbal a la vista', vida: 'Campus de universidades y Mall Florida Center, cerca' },
  'Providencia': { metro: 'Línea 1: Pedro de Valdivia y Los Leones; Línea 6: Inés de Suárez', salud: 'Clínica Santa María, cerca', verde: 'Parque Bustamante y Parque Inés de Suárez', vida: 'Barrio Italia, cafés y comercio de Providencia' },
  'Las Condes': { metro: 'Línea 1: Escuela Militar y Manquehue', salud: 'Clínica Las Condes y Clínica Alemana, cerca', verde: 'Parque Araucano', vida: 'Mall Parque Arauco y comercio de Apoquindo' },
  'La Florida': { metro: 'Línea 4: Vicuña Mackenna, Vicente Valdés y Mirador', salud: 'Hospital Clínico La Florida', verde: 'Parque Mirador Azul', vida: 'Mall Plaza Vespucio y Florida Center' }
};

if (typeof module !== 'undefined') module.exports = {
  FECHA_REFERENCIA: FECHA_REFERENCIA,
  ORIGEN_ARRIENDO: ORIGEN_ARRIENDO,
  PROYECTOS: PROYECTOS,
  DEPARTAMENTOS: DEPARTAMENTOS,
  USADOS: USADOS,
  ARRIENDOS_OPCION: ARRIENDOS_OPCION,
  BARRIOS: BARRIOS,
  departamentosDe: departamentosDe,
  buscarProyecto: buscarProyecto
};
