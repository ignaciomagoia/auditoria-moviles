/* Archivo temporal de operadores de períodos anteriores, sin publicar.
const operator = (name, shift, totalEvents, assignedResources) => ({
  id: `${name}|${shift}`,
  name,
  shift,
  totalEvents,
  assignedResources,
  unassignedResources: totalEvents - assignedResources,
})

const correctedNovemberOperators = [
  ['agostina.cabral', 'E', 7, 6], ['agustin.lazarte', 'D', 2, 1], ['agustin.lazarte', 'F', 19, 7],
  ['alan.olivero', 'F', 11, 5], ['alexander.montaño', 'E', 17, 13], ['alexander.montaño', 'F', 10, 6],
  ['altamirano.joaquin', 'B', 4, 3], ['ana.gomez', 'B', 2, 2], ['ana.gomez', 'D', 65, 30],
  ['antonella.carollo', 'B', 1, 0], ['antonella.correa', 'F', 2, 2], ['antonella.cueva', 'D', 7, 1],
  ['antonella.cueva', 'F', 2, 0], ['antonella.difrancesca', 'D', 1, 1], ['carolina.rosso', 'D', 21, 9],
  ['celeste.suarez', 'B', 15, 12], ['cintia.ramos', 'B', 1, 1], ['cintia.ramos', 'D', 29, 18],
  ['cintia.ramos', 'F', 1, 1], ['dahyana.zamorano', 'D', 1, 0], ['daniela.gonzalez', 'E', 9, 6],
  ['david.bosio', 'F', 10, 6], ['delfina.paz', 'B', 19, 17], ['estefania.ybañez', 'B', 31, 23],
  ['fabricio.cabral', 'B', 33, 19], ['facundo.barrionuevo', 'E', 9, 6], ['hernan.fuentes', 'B', 11, 9],
  ['ignacio.marino', 'D', 28, 9], ['ignacio.marino', 'F', 1, 1], ['isabel.leiva', 'D', 1, 1],
  ['isabel.leiva', 'F', 4, 1], ['ismael.zamuz', 'B', 3, 3], ['ismael.zamuz', 'D', 37, 24],
  ['jazmin.ramirez', 'B', 21, 20], ['jesica.lopez', 'D', 2, 0], ['jesica.lopez', 'F', 10, 6],
  ['josue.chazarreta', 'B', 2, 1], ['juan.esquibel', 'B', 9, 7], ['julieta.reynoso', 'B', 2, 1],
  ['julieta.reynoso', 'E', 1, 0], ['lara.escudero', 'D', 1, 0], ['lucia.romero', 'B', 15, 9],
  ['luciana.antunez', 'E', 10, 8], ['luisiana.unamuno', 'B', 8, 5], ['malena.rosa', 'D', 39, 14],
  ['martina.guzman', 'D', 34, 21], ['martina.guzman', 'F', 1, 1], ['martina.torres', 'D', 1, 0],
  ['martina.torres', 'F', 34, 14], ['mateo.acosta', 'D', 30, 11], ['mateo.acosta', 'F', 1, 0],
  ['melania.moyano', 'E', 8, 8], ['milagros.oviedo', 'E', 3, 2], ['nahuel.ribaudo', 'F', 15, 12],
  ['nancy.farias', 'E', 9, 9], ['nicolas.gonzalez', 'E', 1, 1], ['nicolas.uliarte', 'B', 3, 1],
  ['pamela.gigena', 'D', 4, 2], ['paula.podboraczynski', 'E', 7, 2], ['rocio.fuentecilla', 'D', 8, 3],
  ['rocio.fuentecilla', 'F', 22, 12], ['santiago.repiso', 'F', 1, 0], ['tomas.fernandez', 'F', 1, 1],
  ['virginia.herrera', 'F', 5, 3], ['wanda.peralta', 'B', 24, 19], ['wilda.ponce', 'B', 3, 0],
  ['wilda.ponce', 'D', 46, 29], ['yamila.vega', 'E', 7, 5],
].map(([name, shift, totalEvents, assignedResources]) => operator(name, shift, totalEvents, assignedResources))

// Operadores consolidados desde ASIGANCION 25 Y 26.csv y asociados a la nómina por turno.
export const resourceOperatorsByPeriod = {
  '2026-11-02_2026-11-03': [
    operator('agostina.cabral', 'E', 7, 6), operator('agustin.lazarte', 'F', 21, 8),
    operator('alan.olivero', 'F', 11, 5), operator('alexander.montaño', 'E', 27, 19),
    operator('altamirano.joaquin', 'B', 4, 3), operator('ana.gomez', 'D', 67, 32),
    operator('antonella.carollo', 'D', 1, 0), operator('antonella.correa', 'F', 2, 2),
    operator('antonella.cueva', 'D', 9, 1), operator('antonella.difrancesca', 'D', 1, 1),
    operator('carolina.rosso', 'D', 21, 9), operator('celeste.suarez', 'B', 15, 12),
    operator('cintia.ramos', 'D', 31, 20), operator('dahyana.zamorano', 'D', 1, 0),
    operator('daniela.gonzalez', 'E', 9, 6), operator('david.bosio', 'F', 10, 6),
    operator('delfina.paz', 'B', 19, 17), operator('estefania.ybañez', 'B', 31, 23),
    operator('fabricio.cabral', 'B', 33, 19), operator('facundo.barrionuevo', 'E', 9, 6),
    operator('hernan.fuentes', 'B', 11, 9), operator('ignacio.marino', 'D', 29, 10),
    operator('isabel.leiva', 'F', 5, 2), operator('ismael.zamuz', 'D', 40, 27),
    operator('jazmin.ramirez', 'B', 21, 20), operator('jesica.lopez', 'E', 12, 6),
    operator('josue.chazarreta', 'B', 2, 1), operator('juan.esquibel', 'B', 9, 7),
    operator('julieta.reynoso', 'B', 3, 1), operator('lara.escudero', 'F', 1, 0),
    operator('lucia.romero', 'B', 15, 9), operator('luciana.antunez', 'E', 10, 8),
    operator('luisiana.unamuno', 'B', 8, 5), operator('malena.rosa', 'D', 40, 14),
    operator('martina.guzman', 'D', 34, 21), operator('martina.torres', 'F', 35, 14),
    operator('mateo.acosta', 'D', 31, 11), operator('melania.moyano', 'E', 8, 8),
    operator('milagros.oviedo', 'E', 3, 2), operator('nadia.segura', 'F', 1, 0),
    operator('nahuel.ribaudo', 'F', 15, 12), operator('nancy.farias', 'E', 9, 9),
    operator('nicolas.gonzalez', 'B', 1, 1), operator('nicolas.uliarte', 'B', 3, 1),
    operator('pamela.gigena', 'D', 4, 2), operator('paula.podboraczynski', 'E', 7, 2),
    operator('rocio.fuentecilla', 'F', 30, 15), operator('santiago.repiso', 'F', 1, 0),
    operator('tomas.fernandez', 'B', 1, 1), operator('virginia.herrera', 'A', 5, 3),
    operator('wanda.peralta', 'B', 24, 19), operator('wilda.ponce', 'D', 49, 29),
    operator('yamila.vega', 'E', 7, 5),
  ],
  '2026-10-25_2026-10-26': [
    operator('agustin.lazarte', 'F', 13, 0), operator('alan.olivero', 'F', 9, 1),
    operator('alexander.montaño', 'E', 14, 11), operator('ana.gomez', 'D', 34, 11),
    operator('antonella.carollo', 'D', 5, 0), operator('antonella.correa', 'F', 15, 4),
    operator('antonella.cueva', 'D', 27, 5), operator('antonella.difrancesca', 'D', 25, 2),
    operator('carolina.rosso', 'D', 10, 0), operator('constanza.roldan', 'F', 1, 0),
    operator('dahyana.zamorano', 'D', 2, 0), operator('david.bosio', 'F', 12, 1),
    operator('delfina.paz', 'B', 16, 13), operator('estefania.ybañez', 'B', 12, 10),
    operator('fabricio.cabral', 'B', 32, 21), operator('facundo.barrionuevo', 'E', 17, 10),
    operator('fernanda.diaz', 'F', 3, 0), operator('franco.barrionuevo', 'E', 13, 2),
    operator('hernan.fuentes', 'B', 17, 15), operator('ian.farias', 'C', 2, 2),
    operator('ignacio.marino', 'D', 1, 0), operator('isabel.leiva', 'F', 7, 1),
    operator('ismael.zamuz', 'D', 37, 4), operator('jazmin.ramirez', 'B', 9, 5),
    operator('julieta.reynoso', 'B', 2, 1), operator('lorena.soria', 'B', 15, 11),
    operator('lucia.romero', 'B', 23, 19), operator('luciana.antunez', 'E', 27, 18),
    operator('martina.torres', 'F', 26, 4), operator('mateo.acosta', 'D', 40, 10),
    operator('melania.moyano', 'E', 24, 12), operator('milagros.oviedo', 'E', 9, 5),
    operator('milena.quinteros', 'D', 30, 17), operator('nancy.farias', 'E', 13, 5),
    operator('nicolas.gonzalez', 'B', 5, 1), operator('noelia.gorosito', 'A', 12, 0),
    operator('oriana.moyano', 'B', 27, 21), operator('pablo.azize', 'C', 7, 0),
    operator('pamela.gigena', 'D', 11, 3), operator('paula.podboraczynski', 'E', 7, 3),
    operator('rocio.fuentecilla', 'F', 22, 4), operator('tiziana.martinez', 'B', 1, 1),
    operator('valentina.palmieri', 'C', 9, 1), operator('veronica.paz', 'D', 24, 1),
    operator('wanda.peralta', 'B', 20, 14), operator('wilda.ponce', 'D', 39, 1),
    operator('yamila.vega', 'E', 25, 9), operator('yesica.varela', 'E', 3, 2),
  ],
}

resourceOperatorsByPeriod['2026-11-02_2026-11-03'] = correctedNovemberOperators
*/

const operator = (name, shift, totalEvents, correctlyAssignedResources, incorrectlyAssignedResources, unassignedResources) => ({
  id: `${name}|${shift}`,
  name,
  shift,
  totalEvents,
  correctlyAssignedResources,
  incorrectlyAssignedResources,
  unassignedResources,
})

const november14And15Operators = [
  ['altamirano.joaquin', 'B', 1, 1, 0, 0], ['ana.gomez', 'B', 2, 1, 1, 0], ['antonella.correa', 'B', 1, 0, 0, 1],
  ['celeste.suarez', 'B', 10, 7, 2, 1], ['delfina.paz', 'B', 6, 3, 1, 2], ['estefania.ybañez', 'B', 10, 5, 4, 1],
  ['fabricio.cabral', 'B', 52, 39, 13, 0], ['hernan.fuentes', 'B', 13, 8, 4, 1], ['ismael.farias', 'B', 5, 4, 1, 0],
  ['ismael.zamuz', 'B', 1, 1, 0, 0], ['julieta.reynoso', 'B', 7, 1, 1, 5], ['julieta.rivarola', 'B', 13, 12, 1, 0],
  ['leonela.jaime', 'B', 11, 9, 2, 0], ['lorena.soria', 'B', 13, 8, 4, 1], ['lucia.romero', 'B', 1, 1, 0, 0],
  ['luisiana.unamuno', 'B', 20, 15, 3, 2], ['luz.nieto', 'B', 12, 12, 0, 0], ['macarena.basualdo', 'B', 3, 1, 0, 2],
  ['mateo.acosta', 'B', 2, 2, 0, 0], ['mayco.patino', 'B', 1, 0, 1, 0], ['milena.quinteros', 'B', 1, 0, 1, 0],
  ['nicolas.uliarte', 'B', 9, 8, 0, 1], ['rocio.ferreyra', 'B', 7, 4, 1, 2], ['rocio.fuentecilla', 'B', 23, 16, 5, 2], ['tiziana.martinez', 'B', 1, 1, 0, 0],
  ['ana.gomez', 'D', 77, 50, 26, 1], ['antonella.carollo', 'D', 4, 2, 2, 0], ['antonella.correa', 'D', 3, 3, 0, 0],
  ['antonella.cueva', 'D', 40, 32, 7, 1], ['carla.perez', 'D', 2, 2, 0, 0], ['carolina.rosso', 'D', 34, 22, 11, 1],
  ['cintia.ramos', 'D', 23, 9, 14, 0], ['dahyana.zamorano', 'D', 5, 2, 3, 0], ['daniela.gonzalez', 'D', 11, 2, 8, 1],
  ['gabriel.aguirre', 'D', 1, 1, 0, 0], ['gonzalo.canut', 'D', 5, 2, 1, 2], ['guada.gomez', 'D', 8, 6, 2, 0],
  ['ismael.farias', 'D', 6, 2, 4, 0], ['ismael.zamuz', 'D', 40, 31, 8, 1], ['julian.albaro', 'D', 2, 2, 0, 0],
  ['luz.nieto', 'D', 1, 1, 0, 0], ['malena.arreguez', 'D', 2, 0, 0, 2], ['malena.rosa', 'D', 32, 22, 8, 2],
  ['maria.jabour', 'D', 12, 8, 4, 0], ['martina.torres', 'D', 3, 2, 1, 0], ['mateo.acosta', 'D', 33, 28, 5, 0],
  ['mayco.patino', 'D', 33, 22, 9, 2], ['milena.quinteros', 'D', 7, 7, 0, 0], ['nicole.gutierrez', 'D', 1, 1, 0, 0],
  ['pamela.gigena', 'D', 4, 2, 2, 0], ['paola.escalzo', 'D', 4, 2, 2, 0], ['valentina.masucci', 'D', 4, 3, 1, 0],
  ['victoria.barraza', 'D', 2, 1, 1, 0], ['wilda.ponce', 'D', 12, 10, 2, 0],
  ['agostina.cabral', 'E', 11, 8, 2, 1], ['alexander.montaño', 'E', 12, 8, 2, 2], ['carla.lopez', 'E', 4, 2, 2, 0],
  ['daniela.gonzalez', 'E', 14, 12, 2, 0], ['estefania.ybañez', 'E', 2, 2, 0, 0], ['facundo.barrionuevo', 'E', 21, 20, 1, 0],
  ['julieta.aguirre', 'E', 1, 1, 0, 0], ['milagros.oviedo', 'E', 17, 16, 1, 0], ['nancy.farias', 'E', 14, 9, 4, 1],
  ['victoria.barraza', 'E', 14, 12, 2, 0], ['yamila.vega', 'E', 27, 14, 12, 1],
  ['alan.olivero', 'F', 7, 3, 4, 0], ['antonella.correa', 'F', 45, 27, 14, 4], ['antonella.cueva', 'F', 3, 1, 2, 0],
  ['barbara.gatica', 'F', 8, 2, 6, 0], ['carla.perez', 'F', 10, 5, 2, 3], ['cintia.ramos', 'F', 1, 0, 1, 0],
  ['dahyana.zamorano', 'F', 1, 1, 0, 0], ['david.bosio', 'F', 40, 20, 12, 8], ['fabricio.cabral', 'F', 1, 1, 0, 0],
  ['gabriel.aguirre', 'F', 50, 18, 23, 9], ['julian.albaro', 'F', 35, 13, 6, 16], ['lorena.soria', 'F', 1, 0, 0, 1],
  ['macarena.basualdo', 'F', 15, 8, 2, 5], ['martina.torres', 'F', 70, 34, 28, 8], ['mateo.acosta', 'F', 1, 0, 1, 0],
  ['mondel.gomez', 'F', 19, 12, 6, 1], ['nicolas.murua', 'F', 4, 4, 0, 0], ['nicole.gutierrez', 'F', 5, 3, 1, 1],
  ['noelia.araya', 'F', 1, 1, 0, 0], ['paola.escalzo', 'F', 20, 15, 3, 2], ['santiago.repiso', 'F', 7, 5, 1, 1],
].map(([name, shift, totalEvents, correctlyAssignedResources, incorrectlyAssignedResources, unassignedResources]) => (
  operator(name, shift, totalEvents, correctlyAssignedResources, incorrectlyAssignedResources, unassignedResources)
))

const november16And17Operators = [
  ['agostina.ledezma', 'A', 1, 1, 0, 0], ['agustina.amaya', 'A', 20, 16, 4, 0], ['brenda.romero', 'A', 4, 4, 0, 0],
  ['deborah.juarez', 'A', 10, 8, 2, 0], ['florencia.ojeda', 'A', 24, 15, 9, 0], ['florencia.rosso', 'A', 9, 8, 1, 0],
  ['gabriel.diaz', 'A', 16, 8, 8, 0], ['ismael.farias', 'A', 5, 3, 1, 1], ['leandro.iglesias', 'A', 7, 6, 1, 0],
  ['lisandro.rosales', 'A', 1, 1, 0, 0], ['macarena.basualdo', 'A', 1, 1, 0, 0], ['martina.gomez', 'A', 1, 1, 0, 0],
  ['melisa.bonaldi', 'A', 9, 4, 5, 0], ['nicolas.murua', 'A', 1, 1, 0, 0], ['noelia.gorosito', 'A', 12, 5, 7, 0],
  ['pablo.azize', 'A', 1, 1, 0, 0], ['regina.olmedo', 'A', 2, 2, 0, 0], ['santiago.guzman', 'A', 26, 21, 4, 1], ['valentina.gomez', 'A', 24, 16, 7, 1],
  ['agostina.cabral', 'C', 2, 2, 0, 0], ['agustin.diaz', 'C', 1, 1, 0, 0], ['ana.varela', 'C', 16, 10, 6, 0],
  ['camila.quevedo', 'C', 2, 2, 0, 0], ['facundo.barrionuevo', 'C', 1, 1, 0, 0], ['gonzalo.canut', 'C', 2, 2, 0, 0],
  ['ismael.farias', 'C', 2, 1, 1, 0], ['ivon.ocaño', 'C', 14, 13, 1, 0], ['jazmin.orioni', 'C', 19, 14, 5, 0],
  ['macarena.basualdo', 'C', 1, 0, 1, 0], ['maico.ocaña', 'C', 3, 0, 3, 0], ['maria.jabour', 'C', 19, 16, 3, 0],
  ['martina.gomez', 'C', 31, 22, 9, 0], ['mayra.matrangulo', 'C', 16, 13, 3, 0], ['milena.quinteros', 'C', 15, 11, 3, 1],
  ['nancy.farias', 'C', 2, 2, 0, 0], ['nicolas.murua', 'C', 31, 17, 14, 0], ['noelia.farias', 'C', 17, 13, 4, 0],
  ['regina.olmedo', 'C', 40, 26, 12, 2], ['rocio.vidart', 'C', 3, 0, 1, 2], ['sofia.gonzalez', 'C', 17, 10, 7, 0],
  ['sofia.jabour', 'C', 39, 27, 10, 2], ['tiziana.martinez', 'C', 5, 2, 3, 0], ['tomas.fernandez', 'C', 1, 0, 1, 0], ['yamila.vega', 'C', 1, 1, 0, 0],
  ['agostina.cabral', 'E', 11, 5, 4, 2], ['alexander.montaño', 'E', 19, 14, 5, 0], ['camila.quevedo', 'E', 4, 3, 1, 0],
  ['daniela.gonzalez', 'E', 8, 6, 2, 0], ['facundo.barrionuevo', 'E', 9, 8, 0, 1], ['julieta.aguirre', 'E', 4, 4, 0, 0],
  ['milagros.oviedo', 'E', 4, 2, 2, 0], ['nancy.farias', 'E', 15, 7, 7, 1], ['tiziana.martinez', 'E', 1, 0, 1, 0], ['yamila.vega', 'E', 14, 11, 3, 0],
  ['antonella.correa', 'F', 8, 4, 3, 1], ['carla.perez', 'F', 7, 6, 0, 1], ['david.bosio', 'F', 11, 7, 1, 3],
  ['gabriel.aguirre', 'F', 5, 1, 3, 1], ['julian.albaro', 'F', 11, 7, 1, 3], ['martina.torres', 'F', 28, 21, 7, 0],
  ['nicolas.murua', 'F', 3, 2, 0, 1], ['nicole.gutierrez', 'F', 9, 6, 1, 2], ['paola.escalzo', 'F', 13, 8, 4, 1], ['santiago.repiso', 'F', 12, 9, 3, 0],
].map(([name, shift, totalEvents, correctlyAssignedResources, incorrectlyAssignedResources, unassignedResources]) => (
  operator(name, shift, totalEvents, correctlyAssignedResources, incorrectlyAssignedResources, unassignedResources)
))

const november22And23Operators = [
  ['antonella.cueva', 'B', 1, 1, 0, 0], ['celeste.suarez', 'B', 15, 14, 1, 0], ['delfina.paz', 'B', 12, 11, 1, 0],
  ['estefania.ybañez', 'B', 16, 10, 5, 1], ['fabricio.cabral', 'B', 41, 32, 9, 0], ['hernan.fuentes', 'B', 4, 3, 1, 0],
  ['ismael.farias', 'B', 4, 3, 1, 0], ['julieta.reynoso', 'B', 8, 6, 2, 0], ['julieta.rivarola', 'B', 14, 13, 0, 1],
  ['luisiana.unamuno', 'B', 18, 16, 1, 1], ['luz.nieto', 'B', 14, 8, 5, 1], ['martina.guzman', 'B', 1, 0, 1, 0],
  ['natalia.lujan', 'B', 1, 1, 0, 0], ['nicolas.uliarte', 'B', 1, 1, 0, 0], ['rocio.ferreyra', 'B', 13, 3, 9, 1],
  ['rocio.fuentecilla', 'B', 21, 16, 4, 1], ['tiziana.martinez', 'B', 1, 0, 1, 0],
  ['agustina.amaya', 'D', 15, 11, 4, 0], ['ana.gomez', 'D', 18, 16, 2, 0], ['antonella.carollo', 'D', 1, 1, 0, 0],
  ['antonella.cueva', 'D', 22, 18, 4, 0], ['carolina.rosso', 'D', 25, 19, 5, 1], ['cintia.ramos', 'D', 8, 6, 2, 0],
  ['dahyana.zamorano', 'D', 4, 2, 2, 0], ['david.bosio', 'D', 1, 1, 0, 0], ['facundo.barrionuevo', 'D', 9, 9, 0, 0],
  ['gabriel.aguirre', 'D', 4, 3, 1, 0], ['guada.gomez', 'D', 29, 24, 5, 0], ['malena.rosa', 'D', 12, 12, 0, 0],
  ['martina.guzman', 'D', 2, 0, 2, 0], ['martina.torres', 'D', 2, 0, 2, 0], ['mateo.acosta', 'D', 25, 20, 5, 0],
  ['mayco.patino', 'D', 32, 27, 5, 0], ['milena.quinteros', 'D', 18, 12, 4, 2], ['mondel.gomez', 'D', 3, 2, 1, 0],
  ['natalia.lujan', 'D', 15, 11, 4, 0], ['rocio.fuentecilla', 'D', 1, 1, 0, 0], ['veronica.paz', 'D', 28, 23, 3, 2], ['wilda.ponce', 'D', 23, 17, 5, 1],
  ['agostina.cabral', 'E', 10, 8, 2, 0], ['agustina.claucich', 'E', 3, 3, 0, 0], ['camila.quevedo', 'E', 13, 11, 1, 1],
  ['carla.lopez', 'E', 8, 6, 2, 0], ['daniela.gonzalez', 'E', 11, 6, 3, 2], ['fabricio.cabral', 'E', 1, 1, 0, 0],
  ['florencia.ojeda', 'E', 20, 8, 9, 3], ['franco.barrionuevo', 'E', 18, 17, 1, 0], ['hernan.fuentes', 'E', 4, 1, 1, 2],
  ['julieta.aguirre', 'E', 5, 3, 1, 1], ['luz.nieto', 'E', 2, 1, 0, 1], ['mia.ledesma', 'E', 30, 25, 5, 0],
  ['nancy.farias', 'E', 17, 10, 5, 2], ['valeria.rodriguez', 'E', 1, 1, 0, 0], ['yamila.vega', 'E', 12, 5, 3, 4], ['yazmin.abrego', 'E', 15, 14, 1, 0],
  ['barbara.gatica', 'F', 11, 7, 4, 0], ['carla.perez', 'F', 8, 7, 1, 0], ['david.bosio', 'F', 30, 14, 6, 10],
  ['elodina.barrera', 'F', 28, 18, 7, 3], ['gabriel.aguirre', 'F', 22, 13, 4, 5], ['gonzalo.canut', 'F', 3, 2, 1, 0],
  ['isabel.leiva', 'F', 15, 9, 2, 4], ['julian.albaro', 'F', 27, 19, 5, 3], ['maria.criado', 'F', 15, 7, 6, 2],
  ['martina.torres', 'F', 35, 21, 6, 8], ['mondel.gomez', 'F', 4, 4, 0, 0], ['nicole.gutierrez', 'F', 6, 5, 1, 0],
  ['paola.escalzo', 'F', 19, 12, 1, 6], ['santiago.repiso', 'F', 22, 9, 12, 1],
].map(([name, shift, totalEvents, correctlyAssignedResources, incorrectlyAssignedResources, unassignedResources]) => (
  operator(name, shift, totalEvents, correctlyAssignedResources, incorrectlyAssignedResources, unassignedResources)
))

const november24And25Operators = [
  ['agustina.amaya', 'A', 25, 22, 3, 0], ['deborah.juarez', 'A', 9, 9, 0, 0], ['erika.aguirre', 'A', 1, 1, 0, 0],
  ['florencia.ojeda', 'A', 11, 8, 3, 0], ['florencia.rosso', 'A', 15, 8, 7, 0], ['gabriel.diaz', 'A', 16, 11, 5, 0],
  ['gabriela.rojas', 'A', 3, 2, 1, 0], ['leandro.iglesias', 'A', 16, 15, 1, 0], ['maria.jabour', 'A', 1, 1, 0, 0],
  ['melisa.bonaldi', 'A', 11, 7, 4, 0], ['nicolas.murua', 'A', 1, 0, 1, 0], ['noelia.gorosito', 'A', 7, 4, 3, 0],
  ['santiago.guzman', 'A', 32, 24, 8, 0], ['sofia.gonzalez', 'A', 1, 1, 0, 0], ['sofia.rocchelli', 'A', 1, 1, 0, 0],
  ['sol.maldonado', 'A', 26, 23, 3, 0], ['valentina.gomez', 'A', 3, 3, 0, 0], ['walter.moreno', 'A', 1, 1, 0, 0],
  ['agostina.cabral', 'C', 3, 3, 0, 0], ['ana.varela', 'C', 14, 14, 0, 0], ['facundo.barrionuevo', 'C', 3, 3, 0, 0],
  ['franco.barrionuevo', 'C', 1, 1, 0, 0], ['gonzalo.canut', 'C', 14, 12, 2, 0], ['ivon.ocaño', 'C', 16, 16, 0, 0],
  ['jazmin.orioni', 'C', 22, 20, 1, 1], ['leandro.iglesias', 'C', 1, 0, 1, 0], ['maria.jabour', 'C', 17, 14, 3, 0],
  ['martina.gomez', 'C', 38, 37, 0, 1], ['martina.guzman', 'C', 12, 11, 1, 0], ['mayra.matrangulo', 'C', 21, 17, 4, 0],
  ['nicolas.murua', 'C', 49, 47, 2, 0], ['nicolas.uliarte', 'C', 2, 2, 0, 0], ['noelia.farias', 'C', 15, 12, 3, 0],
  ['regina.olmedo', 'C', 33, 30, 3, 0], ['sofia.gonzalez', 'C', 17, 16, 1, 0], ['sofia.jabour', 'C', 14, 11, 3, 0], ['wanda.peralta', 'C', 1, 1, 0, 0],
  ['agostina.cabral', 'E', 11, 10, 1, 0], ['alexander.montaño', 'E', 22, 21, 1, 0], ['camila.quevedo', 'E', 17, 15, 0, 2],
  ['daniela.gonzalez', 'E', 11, 10, 1, 0], ['facundo.barrionuevo', 'E', 13, 9, 1, 3], ['franco.barrionuevo', 'E', 8, 7, 1, 0],
  ['julieta.aguirre', 'E', 3, 3, 0, 0], ['leandro.iglesias', 'E', 1, 1, 0, 0], ['mia.ledesma', 'E', 4, 1, 3, 0],
  ['nancy.farias', 'E', 13, 10, 3, 0], ['noelia.gorosito', 'E', 1, 1, 0, 0], ['wanda.peralta', 'E', 10, 9, 1, 0], ['yamila.vega', 'E', 22, 13, 7, 2],
  ['carla.perez', 'F', 8, 7, 1, 0], ['david.bosio', 'F', 13, 8, 0, 5], ['elodina.barrera', 'F', 2, 0, 1, 1],
  ['gabriel.aguirre', 'F', 7, 6, 0, 1], ['gonzalo.canut', 'F', 4, 4, 0, 0], ['isabel.leiva', 'F', 3, 2, 1, 0],
  ['julian.albaro', 'F', 11, 7, 4, 0], ['mondel.gomez', 'F', 16, 12, 3, 1], ['paola.escalzo', 'F', 4, 3, 0, 1], ['santiago.repiso', 'F', 3, 3, 0, 0],
].map(([name, shift, totalEvents, correctlyAssignedResources, incorrectlyAssignedResources, unassignedResources]) => (
  operator(name, shift, totalEvents, correctlyAssignedResources, incorrectlyAssignedResources, unassignedResources)
))

const december12And13Operators = [
  ['agustina.amaya', 'B', 11, 9, 1, 1], ['celeste.suarez', 'B', 12, 10, 1, 1], ['delfina.paz', 'B', 8, 7, 1, 0],
  ['estefania.ybañez', 'B', 1, 1, 0, 0], ['fabricio.cabral', 'B', 7, 5, 2, 0], ['gabriel.diaz', 'B', 14, 12, 2, 0],
  ['hernan.fuentes', 'B', 1, 1, 0, 0], ['jazmin.ramirez', 'B', 15, 11, 4, 0], ['josue.chazarreta', 'B', 12, 9, 2, 1],
  ['juan.esquibel', 'B', 7, 6, 1, 0], ['julieta.reynoso', 'B', 26, 24, 2, 0], ['julieta.rivarola', 'B', 8, 4, 3, 1],
  ['luis.baigorria', 'B', 11, 11, 0, 0], ['luisiana.unamuno', 'B', 11, 10, 1, 0], ['luz.nieto', 'B', 10, 10, 0, 0],
  ['maria.sanchez', 'B', 2, 2, 0, 0], ['nicolas.gonzalez', 'B', 14, 14, 0, 0], ['nicolas.uliarte', 'B', 3, 3, 0, 0],
  ['pilar.zalazar', 'B', 7, 7, 0, 0], ['rocio.ferreyra', 'B', 9, 8, 1, 0], ['rocio.fuentecilla', 'B', 11, 10, 0, 1],
  ['wilda.ponce', 'B', 1, 1, 0, 0],
  ['ana.gomez', 'D', 39, 39, 0, 0], ['antonella.carollo', 'D', 1, 1, 0, 0], ['antonella.cueva', 'D', 25, 20, 4, 1],
  ['cintia.ramos', 'D', 15, 14, 0, 1], ['constanza.roldan', 'D', 1, 1, 0, 0], ['dahyana.zamorano', 'D', 3, 3, 0, 0],
  ['gabriel.aguirre', 'D', 1, 1, 0, 0], ['guadalupe.gomez', 'D', 23, 22, 1, 0], ['malena.rosa', 'D', 4, 4, 0, 0],
  ['mateo.acosta', 'D', 15, 14, 0, 1], ['mayco.patino', 'D', 28, 22, 6, 0], ['milena.quinteros', 'D', 27, 26, 1, 0],
  ['mondel.gomez', 'D', 14, 13, 1, 0], ['noelia.farias', 'D', 7, 7, 0, 0], ['regina.olmedo', 'D', 13, 13, 0, 0],
  ['sasha.ochoa', 'D', 17, 17, 0, 0], ['valeria.marquez', 'D', 4, 2, 2, 0], ['veronica.paz', 'D', 29, 23, 4, 2],
  ['victoria.barraza', 'D', 11, 11, 0, 0], ['wilda.ponce', 'D', 23, 21, 2, 0],
  ['agostina.cabral', 'E', 20, 20, 0, 0], ['agostina.diaz', 'E', 20, 20, 0, 0], ['alexander.montaño', 'E', 9, 7, 2, 0],
  ['camila.quevedo', 'E', 18, 15, 2, 1], ['daniela.gonzalez', 'E', 15, 14, 0, 1], ['facundo.barrionuevo', 'E', 22, 20, 1, 1],
  ['franco.barrionuevo', 'E', 18, 18, 0, 0], ['gabriela.colazo', 'E', 6, 6, 0, 0], ['julieta.aguirre', 'E', 5, 3, 0, 2],
  ['maico.ocaña', 'E', 13, 13, 0, 0], ['nancy.farias', 'E', 17, 17, 0, 0], ['yamila.vega', 'E', 27, 25, 1, 1],
  ['yazmin.abrego', 'E', 6, 6, 0, 0],
  ['alan.olivero', 'F', 1, 1, 0, 0], ['barbara.gatica', 'F', 36, 30, 4, 2], ['david.bosio', 'F', 27, 26, 1, 0],
  ['delia.baigorria', 'F', 9, 8, 1, 0], ['gabriel.aguirre', 'F', 27, 24, 0, 3], ['guadalupe.gomez', 'F', 14, 14, 0, 0],
  ['isabel.leiva', 'F', 16, 14, 2, 0], ['julian.albaro', 'F', 28, 19, 7, 2], ['maria.criado', 'F', 24, 23, 1, 0],
  ['martina.torres', 'F', 47, 41, 5, 1], ['nahuel.ribaudo', 'F', 45, 43, 2, 0], ['paola.escalzo', 'F', 12, 8, 2, 2],
  ['santiago.repiso', 'F', 23, 20, 3, 0],
].map(([name, shift, totalEvents, correctlyAssignedResources, incorrectlyAssignedResources, unassignedResources]) => (
  operator(name, shift, totalEvents, correctlyAssignedResources, incorrectlyAssignedResources, unassignedResources)
))

const december8And9Operators = [
  ['alex.bustos', 'B', 4, 4, 0, 0], ['celeste.suarez', 'B', 15, 11, 4, 0], ['delfina.paz', 'B', 9, 7, 2, 0],
  ['fabricio.cabral', 'B', 18, 18, 0, 0], ['gabriel.diaz', 'B', 8, 7, 1, 0], ['gabriela.rojas', 'B', 3, 1, 2, 0],
  ['hernan.fuentes', 'B', 3, 3, 0, 0], ['ismael.farias', 'B', 2, 2, 0, 0], ['jazmin.ramirez', 'B', 27, 27, 0, 0],
  ['julieta.reynoso', 'B', 5, 4, 1, 0], ['julieta.rivarola', 'B', 17, 14, 3, 0], ['luisiana.unamuno', 'B', 17, 17, 0, 0],
  ['luz.nieto', 'B', 14, 14, 0, 0], ['maria.sanchez', 'B', 4, 3, 1, 0], ['milena.quinteros', 'B', 1, 1, 0, 0],
  ['nicolas.uliarte', 'B', 2, 2, 0, 0], ['rocio.ferreyra', 'B', 4, 4, 0, 0], ['rocio.fuentecilla', 'B', 7, 7, 0, 0],
  ['tiziana.martinez', 'B', 15, 14, 1, 0],
  ['ana.gomez', 'D', 46, 45, 0, 1], ['antonella.carollo', 'D', 6, 6, 0, 0], ['antonella.cueva', 'D', 14, 10, 4, 0],
  ['cintia.ramos', 'D', 2, 2, 0, 0], ['dahyana.zamorano', 'D', 10, 8, 2, 0], ['daniela.gonzalez', 'D', 1, 1, 0, 0],
  ['florencia.montoya', 'D', 1, 0, 1, 0], ['gabriel.aguirre', 'D', 6, 6, 0, 0], ['guadalupe.gomez', 'D', 20, 17, 3, 0],
  ['guadalupe.nuñez', 'D', 1, 1, 0, 0], ['ismael.farias', 'D', 9, 9, 0, 0], ['ismael.zamuz', 'D', 9, 8, 1, 0],
  ['malena.rosa', 'D', 24, 23, 1, 0], ['mateo.acosta', 'D', 24, 24, 0, 0], ['mayco.patino', 'D', 34, 30, 4, 0],
  ['milena.quinteros', 'D', 32, 29, 3, 0], ['mondel.gomez', 'D', 18, 18, 0, 0], ['nicole.gutierrez', 'D', 1, 1, 0, 0],
  ['regina.olmedo', 'D', 13, 13, 0, 0], ['santiago.alba', 'D', 1, 1, 0, 0], ['valeria.marquez', 'D', 2, 2, 0, 0],
  ['veronica.paz', 'D', 30, 25, 5, 0], ['victoria.barraza', 'D', 15, 14, 1, 0], ['wilda.ponce', 'D', 6, 5, 1, 0],
  ['abril.acosta', 'E', 4, 4, 0, 0], ['agostina.cabral', 'E', 11, 11, 0, 0], ['agostina.diaz', 'E', 10, 9, 1, 0],
  ['alexander.montaño', 'E', 17, 15, 2, 0], ['camila.quevedo', 'E', 12, 12, 0, 0], ['facundo.barrionuevo', 'E', 9, 9, 0, 0],
  ['milena.quinteros', 'E', 18, 18, 0, 0], ['nancy.farias', 'E', 6, 6, 0, 0], ['yamila.vega', 'E', 14, 14, 0, 0],
  ['yazmin.abrego', 'E', 5, 5, 0, 0],
  ['antonella.correa', 'F', 27, 25, 0, 2], ['barbara.gatica', 'F', 12, 11, 1, 0], ['daniela.gonzalez', 'F', 15, 15, 0, 0],
  ['delia.baigorria', 'F', 13, 13, 0, 0], ['gabriel.aguirre', 'F', 19, 14, 2, 3], ['guada.gomez', 'F', 11, 10, 1, 0],
  ['ian.farias', 'F', 1, 1, 0, 0], ['isabel.leiva', 'F', 12, 10, 2, 0], ['julian.albaro', 'F', 20, 18, 1, 1],
  ['mondel.gomez', 'F', 8, 8, 0, 0], ['noelia.araya', 'F', 1, 1, 0, 0], ['paola.escalzo', 'F', 16, 15, 0, 1],
  ['santiago.repiso', 'F', 22, 15, 6, 1], ['virginia.herrera', 'F', 5, 5, 0, 0],
].map(([name, shift, totalEvents, correctlyAssignedResources, incorrectlyAssignedResources, unassignedResources]) => (
  operator(name, shift, totalEvents, correctlyAssignedResources, incorrectlyAssignedResources, unassignedResources)
))

const december7And8Operators = [
  ['agustina.amaya', 'A', 14, 14, 0, 0], ['deborah.juarez', 'A', 8, 8, 0, 0], ['florencia.rosso', 'A', 12, 8, 4, 0],
  ['gonzalo.canut', 'A', 1, 1, 0, 0], ['luis.baigorria', 'A', 3, 3, 0, 0], ['macarena.basualdo', 'A', 11, 10, 1, 0],
  ['melisa.bonaldi', 'A', 15, 15, 0, 0], ['nicolas.murua', 'A', 1, 1, 0, 0], ['noelia.gorosito', 'A', 10, 8, 2, 0],
  ['regina.olmedo', 'A', 1, 1, 0, 0], ['santiago.guzman', 'A', 10, 8, 2, 0], ['sofia.jabour', 'A', 1, 1, 0, 0],
  ['sol.maldonado', 'A', 6, 5, 1, 0], ['valentina.gomez', 'A', 7, 7, 0, 0],
  ['alex.bustos', 'B', 3, 3, 0, 0], ['celeste.suarez', 'B', 8, 7, 1, 0], ['delfina.paz', 'B', 4, 4, 0, 0],
  ['fabricio.cabral', 'B', 18, 18, 0, 0], ['gabriel.diaz', 'B', 6, 5, 1, 0], ['gabriela.rojas', 'B', 3, 1, 2, 0],
  ['ismael.farias', 'B', 2, 2, 0, 0], ['jazmin.ramirez', 'B', 14, 14, 0, 0], ['julieta.reynoso', 'B', 2, 2, 0, 0],
  ['julieta.rivarola', 'B', 6, 6, 0, 0], ['luisiana.unamuno', 'B', 10, 10, 0, 0], ['luz.nieto', 'B', 8, 8, 0, 0],
  ['maria.sanchez', 'B', 3, 2, 1, 0], ['milena.quinteros', 'B', 1, 1, 0, 0], ['rocio.fuentecilla', 'B', 4, 4, 0, 0],
  ['antonella.difrancesca', 'C', 9, 9, 0, 0], ['facundo.barrionuevo', 'C', 1, 1, 0, 0], ['gonzalo.canut', 'C', 6, 6, 0, 0],
  ['ivon.ocaño', 'C', 9, 8, 1, 0], ['jazmin.orioni', 'C', 12, 11, 1, 0], ['luca.bustamante', 'C', 1, 0, 0, 1],
  ['luis.baigorria', 'C', 13, 13, 0, 0], ['maria.jabour', 'C', 3, 3, 0, 0], ['martina.gomez', 'C', 8, 8, 0, 0],
  ['mayra.matrangulo', 'C', 15, 12, 3, 0], ['nancy.farias', 'C', 1, 1, 0, 0], ['nicolas.murua', 'C', 16, 16, 0, 0],
  ['regina.olmedo', 'C', 20, 18, 2, 0], ['sofia.gonzalez', 'C', 8, 8, 0, 0], ['sofia.jabour', 'C', 18, 14, 4, 0],
  ['ana.gomez', 'D', 25, 24, 0, 1], ['antonella.carollo', 'D', 4, 4, 0, 0], ['antonella.cueva', 'D', 2, 1, 1, 0],
  ['cintia.ramos', 'D', 2, 2, 0, 0], ['dahyana.zamorano', 'D', 6, 6, 0, 0], ['daniela.gonzalez', 'D', 2, 2, 0, 0],
  ['gabriel.aguirre', 'D', 4, 4, 0, 0], ['guada.gomez', 'D', 2, 1, 1, 0], ['ismael.farias', 'D', 9, 9, 0, 0],
  ['malena.rosa', 'D', 12, 11, 1, 0], ['mateo.acosta', 'D', 10, 10, 0, 0], ['mayco.patino', 'D', 17, 13, 4, 0],
  ['mia.ledesma', 'D', 1, 0, 0, 1], ['milena.quinteros', 'D', 8, 7, 1, 0], ['mondel.gomez', 'D', 18, 18, 0, 0],
  ['nicole.gutierrez', 'D', 1, 1, 0, 0], ['noelia.araya', 'D', 1, 1, 0, 0], ['veronica.paz', 'D', 16, 12, 4, 0],
  ['victoria.barraza', 'D', 14, 13, 1, 0], ['virginia.herrera', 'D', 2, 2, 0, 0], ['wilda.ponce', 'D', 6, 5, 1, 0],
  ['abril.acosta', 'E', 8, 8, 0, 0], ['agostina.cabral', 'E', 26, 25, 1, 0], ['agostina.diaz', 'E', 12, 11, 1, 0],
  ['alexander.montaño', 'E', 25, 23, 2, 0], ['camila.quevedo', 'E', 32, 31, 1, 0], ['facundo.barrionuevo', 'E', 29, 28, 1, 0],
  ['franco.barrionuevo', 'E', 20, 20, 0, 0], ['julieta.aguirre', 'E', 5, 5, 0, 0], ['julieta.reynoso', 'E', 1, 0, 0, 1],
  ['macarena.basualdo', 'E', 1, 1, 0, 0], ['milena.quinteros', 'E', 20, 20, 0, 0], ['nancy.farias', 'E', 21, 20, 0, 1],
  ['rocio.fuentecilla', 'E', 9, 8, 1, 0], ['sasha.ochoa', 'E', 1, 1, 0, 0], ['sol.maldonado', 'E', 1, 1, 0, 0],
  ['yamila.vega', 'E', 36, 35, 1, 0], ['yazmin.abrego', 'E', 17, 14, 1, 2],
  ['antonella.correa', 'F', 8, 7, 0, 1], ['barbara.gatica', 'F', 3, 3, 0, 0], ['delia.baigorria', 'F', 2, 2, 0, 0],
  ['gabriel.aguirre', 'F', 6, 4, 2, 0], ['guada.gomez', 'F', 4, 4, 0, 0], ['isabel.leiva', 'F', 7, 6, 1, 0],
  ['julian.albaro', 'F', 4, 3, 0, 1], ['paola.escalzo', 'F', 4, 3, 0, 1], ['santiago.repiso', 'F', 2, 2, 0, 0],
].map(([name, shift, totalEvents, correctlyAssignedResources, incorrectlyAssignedResources, unassignedResources]) => (
  operator(name, shift, totalEvents, correctlyAssignedResources, incorrectlyAssignedResources, unassignedResources)
))

const december2And3Operators = [
  ['agustina.amaya', 'A', 18, 15, 3, 0], ['deborah.juarez', 'A', 11, 11, 0, 0], ['erika.aguirre', 'A', 1, 1, 0, 0],
  ['florencia.ojeda', 'A', 1, 0, 1, 0], ['florencia.rosso', 'A', 20, 18, 2, 0], ['gabriel.diaz', 'A', 2, 2, 0, 0],
  ['ismael.farias', 'A', 11, 9, 2, 0], ['ivon.ocaño', 'A', 2, 2, 0, 0], ['leandro.iglesias', 'A', 5, 5, 0, 0],
  ['lisandro.rosales', 'A', 1, 0, 1, 0], ['macarena.basualdo', 'A', 25, 24, 1, 0], ['maria.criado', 'A', 1, 0, 1, 0],
  ['martina.gomez', 'A', 1, 1, 0, 0], ['melisa.bonaldi', 'A', 20, 20, 0, 0], ['melisa.torres', 'A', 1, 1, 0, 0],
  ['nicolas.murua', 'A', 1, 0, 1, 0], ['noelia.gorosito', 'A', 14, 11, 3, 0], ['regina.olmedo', 'A', 3, 2, 0, 1],
  ['santiago.guzman', 'A', 39, 35, 4, 0], ['sasha.ochoa', 'A', 1, 1, 0, 0], ['sofia.rocchelli', 'A', 1, 1, 0, 0],
  ['sol.maldonado', 'A', 18, 17, 1, 0], ['valentina.gomez', 'A', 17, 14, 3, 0], ['virginia.herrera', 'A', 1, 1, 0, 0],
  ['agostina.cabral', 'C', 1, 1, 0, 0], ['agustin.diaz', 'C', 2, 2, 0, 0], ['ana.varela', 'C', 6, 6, 0, 0],
  ['facundo.barrionuevo', 'C', 4, 3, 1, 0], ['franco.barrionuevo', 'C', 1, 1, 0, 0], ['gonzalo.canut', 'C', 13, 13, 0, 0],
  ['ismael.farias', 'C', 3, 3, 0, 0], ['ivon.ocaño', 'C', 18, 15, 3, 0], ['jazmin.orioni', 'C', 19, 18, 1, 0],
  ['juan.esquibel', 'C', 13, 13, 0, 0], ['luis.baigorria', 'C', 18, 17, 1, 0], ['maria.jabour', 'C', 23, 19, 4, 0],
  ['martina.gomez', 'C', 28, 26, 2, 0], ['mayra.matrangulo', 'C', 23, 18, 5, 0], ['morena.toledo', 'C', 1, 1, 0, 0],
  ['nancy.farias', 'C', 1, 1, 0, 0], ['nicolas.murua', 'C', 49, 48, 1, 0], ['noelia.farias', 'C', 16, 13, 2, 1],
  ['regina.olmedo', 'C', 47, 43, 3, 1], ['sofia.gonzalez', 'C', 16, 16, 0, 0], ['sofia.jabour', 'C', 41, 35, 6, 0],
  ['tomas.fernandez', 'C', 3, 3, 0, 0], ['wilda.ponce', 'C', 20, 20, 0, 0], ['yamila.vega', 'C', 1, 1, 0, 0],
  ['agostina.cabral', 'E', 18, 18, 0, 0], ['agostina.ledezma', 'E', 1, 0, 1, 0], ['alexander.montaño', 'E', 18, 18, 0, 0],
  ['altamirano.joaquin', 'E', 13, 11, 2, 0], ['camila.quevedo', 'E', 19, 19, 0, 0], ['carla.lopez', 'E', 1, 1, 0, 0],
  ['daniela.gonzalez', 'E', 19, 16, 3, 0], ['facundo.barrionuevo', 'E', 27, 25, 2, 0], ['franco.barrionuevo', 'E', 18, 18, 0, 0],
  ['julieta.aguirre', 'E', 7, 7, 0, 0], ['milagros.oviedo', 'E', 7, 7, 0, 0], ['nancy.farias', 'E', 12, 12, 0, 0],
  ['yamila.vega', 'E', 20, 19, 1, 0], ['yazmin.abrego', 'E', 5, 5, 0, 0],
  ['ana.varela', 'F', 3, 3, 0, 0], ['barbara.gatica', 'F', 12, 9, 3, 0], ['carla.perez', 'F', 9, 4, 5, 0],
  ['david.bosio', 'F', 9, 7, 1, 1], ['gabriel.aguirre', 'F', 10, 7, 2, 1], ['isabel.leiva', 'F', 4, 3, 0, 1],
  ['julian.albaro', 'F', 5, 4, 1, 0], ['martina.torres', 'F', 7, 6, 1, 0], ['mondel.gomez', 'F', 7, 7, 0, 0],
  ['nahuel.ribaudo', 'F', 1, 1, 0, 0], ['paola.escalzo', 'F', 7, 5, 2, 0], ['santiago.repiso', 'F', 9, 8, 1, 0],
].map(([name, shift, totalEvents, correctlyAssignedResources, incorrectlyAssignedResources, unassignedResources]) => (
  operator(name, shift, totalEvents, correctlyAssignedResources, incorrectlyAssignedResources, unassignedResources)
))

const november30AndDecember1Operators = [
  ['carolina.rosso', 'B', 1, 1, 0, 0], ['celeste.suarez', 'B', 17, 15, 2, 0], ['delfina.paz', 'B', 10, 9, 1, 0],
  ['fabricio.cabral', 'B', 33, 32, 1, 0],
  ['guada.gomez', 'B', 1, 1, 0, 0], ['hernan.fuentes', 'B', 9, 9, 0, 0], ['jazmin.ramirez', 'B', 11, 10, 1, 0],
  ['julieta.reynoso', 'B', 5, 5, 0, 0], ['julieta.rivarola', 'B', 14, 13, 1, 0], ['luisiana.unamuno', 'B', 21, 20, 1, 0],
  ['luz.nieto', 'B', 19, 19, 0, 0], ['mayco.patino', 'B', 1, 1, 0, 0], ['morena.quintero', 'B', 9, 9, 0, 0],
  ['nicolas.gonzalez', 'B', 3, 3, 0, 0], ['rocio.ferreyra', 'B', 7, 6, 1, 0], ['rocio.fuentecilla', 'B', 10, 10, 0, 0],
  ['ana.gomez', 'D', 16, 15, 1, 0], ['ana.varela', 'D', 2, 2, 0, 0], ['antonella.carollo', 'D', 2, 1, 1, 0],
  ['antonella.cueva', 'D', 2, 2, 0, 0], ['carolina.rosso', 'D', 29, 24, 3, 2], ['cintia.ramos', 'D', 24, 24, 0, 0],
  ['dahyana.zamorano', 'D', 1, 1, 0, 0], ['facundo.barrionuevo', 'D', 14, 13, 0, 1], ['gabriel.aguirre', 'D', 5, 3, 2, 0],
  ['guada.gomez', 'D', 26, 21, 5, 0], ['malena.rosa', 'D', 28, 22, 6, 0], ['martina.torres', 'D', 6, 6, 0, 0],
  ['mateo.acosta', 'D', 29, 27, 2, 0], ['mayco.patino', 'D', 21, 20, 0, 1], ['mia.ledesma', 'D', 13, 12, 1, 0],
  ['milena.quinteros', 'D', 14, 14, 0, 0], ['nancy.farias', 'D', 10, 10, 0, 0], ['noelia.farias', 'D', 3, 3, 0, 0],
  ['noelia.gorosito', 'D', 17, 17, 0, 0], ['pamela.gigena', 'D', 2, 2, 0, 0], ['veronica.paz', 'D', 11, 11, 0, 0],
  ['victoria.barraza', 'D', 1, 1, 0, 0], ['wilda.ponce', 'D', 20, 19, 1, 0],
  ['agostina.cabral', 'E', 11, 11, 0, 0], ['alexander.montaño', 'E', 14, 12, 2, 0], ['camila.quevedo', 'E', 9, 6, 1, 2],
  ['celeste.suarez', 'E', 1, 1, 0, 0], ['daiana.mansutti', 'E', 3, 2, 1, 0], ['daniela.gonzalez', 'E', 9, 7, 1, 1],
  ['facundo.barrionuevo', 'E', 9, 9, 0, 0], ['guadalupe.nuñez', 'E', 18, 15, 1, 2], ['julieta.reynoso', 'E', 4, 4, 0, 0],
  ['nancy.farias', 'E', 7, 5, 1, 1], ['yamila.vega', 'E', 16, 11, 5, 0],
  ['ana.varela', 'F', 1, 1, 0, 0], ['barbara.gatica', 'F', 15, 11, 3, 1], ['carla.perez', 'F', 2, 1, 1, 0],
  ['david.bosio', 'F', 12, 11, 1, 0], ['elodina.barrera', 'F', 23, 18, 5, 0], ['gabriel.aguirre', 'F', 4, 2, 1, 1],
  ['isabel.leiva', 'F', 8, 6, 0, 2], ['julian.albaro', 'F', 7, 5, 2, 0], ['julieta.reynoso', 'F', 1, 1, 0, 0],
  ['luisiana.unamuno', 'F', 1, 1, 0, 0], ['martina.torres', 'F', 21, 17, 3, 1], ['mondel.gomez', 'F', 4, 4, 0, 0],
  ['paola.escalzo', 'F', 8, 6, 2, 0], ['pilar.zalazar', 'F', 6, 5, 1, 0], ['santiago.repiso', 'F', 7, 4, 3, 0],
].map(([name, shift, totalEvents, correctlyAssignedResources, incorrectlyAssignedResources, unassignedResources]) => (
  operator(name, shift, totalEvents, correctlyAssignedResources, incorrectlyAssignedResources, unassignedResources)
))

const november28And29Operators = [
  ['agostina.cabral', 'A', 1, 1, 0, 0], ['agustina.amaya', 'A', 26, 23, 3, 0], ['deborah.juarez', 'A', 17, 16, 1, 0],
  ['florencia.ojeda', 'A', 15, 15, 0, 0], ['florencia.rosso', 'A', 12, 11, 1, 0], ['gabriel.diaz', 'A', 15, 14, 1, 0],
  ['ismael.farias', 'A', 8, 8, 0, 0], ['jazmin.orioni', 'A', 2, 2, 0, 0], ['leandro.iglesias', 'A', 12, 11, 1, 0],
  ['luciana.antunez', 'A', 4, 4, 0, 0], ['martina.gomez', 'A', 1, 1, 0, 0], ['melisa.bonaldi', 'A', 15, 15, 0, 0],
  ['milagros.oviedo', 'A', 2, 2, 0, 0], ['nicolas.murua', 'A', 2, 1, 1, 0], ['noelia.farias', 'A', 2, 2, 0, 0],
  ['noelia.gorosito', 'A', 14, 13, 1, 0], ['rocio.fuentecilla', 'A', 1, 1, 0, 0], ['santiago.guzman', 'A', 27, 26, 1, 0],
  ['sofia.gonzalez', 'A', 1, 1, 0, 0], ['sofia.rocchelli', 'A', 4, 4, 0, 0], ['sol.maldonado', 'A', 25, 20, 4, 1],
  ['agustin.diaz', 'C', 2, 2, 0, 0], ['ana.varela', 'C', 7, 7, 0, 0], ['camila.quevedo', 'C', 1, 1, 0, 0],
  ['carla.lopez', 'C', 1, 1, 0, 0], ['dahyana.zamorano', 'C', 19, 17, 2, 0], ['daiana.mansutti', 'C', 1, 1, 0, 0],
  ['daniela.gonzalez', 'C', 1, 1, 0, 0], ['facundo.barrionuevo', 'C', 1, 1, 0, 0], ['gonzalo.canut', 'C', 4, 3, 1, 0],
  ['ismael.farias', 'C', 11, 5, 6, 0], ['iva.merlo', 'C', 13, 13, 0, 0], ['ivon.ocaño', 'C', 29, 27, 2, 0],
  ['jazmin.orioni', 'C', 26, 22, 4, 0], ['lucia.romero', 'C', 17, 17, 0, 0], ['malena.rosa', 'C', 26, 25, 1, 0],
  ['maria.jabour', 'C', 8, 7, 1, 0], ['martina.gomez', 'C', 39, 39, 0, 0], ['mayra.matrangulo', 'C', 9, 9, 0, 0],
  ['milagros.oviedo', 'C', 1, 1, 0, 0], ['nancy.farias', 'C', 2, 2, 0, 0], ['nicolas.murua', 'C', 39, 34, 5, 0],
  ['noelia.farias', 'C', 20, 19, 1, 0], ['regina.olmedo', 'C', 41, 36, 3, 2], ['sofia.gonzalez', 'C', 7, 6, 1, 0],
  ['sofia.jabour', 'C', 17, 14, 3, 0], ['yamila.vega', 'C', 1, 1, 0, 0], ['yesica.varela', 'C', 1, 1, 0, 0],
  ['agostina.cabral', 'E', 32, 30, 1, 1], ['alexander.montaño', 'E', 8, 8, 0, 0], ['camila.quevedo', 'E', 32, 30, 2, 0],
  ['carla.lopez', 'E', 26, 14, 5, 7], ['daiana.mansutti', 'E', 4, 4, 0, 0], ['daniela.gonzalez', 'E', 28, 23, 4, 1],
  ['facundo.barrionuevo', 'E', 52, 45, 6, 1], ['gabriel.diaz', 'E', 1, 0, 1, 0], ['guadalupe.nuñez', 'E', 1, 1, 0, 0],
  ['joaquin.hernandez', 'E', 1, 1, 0, 0], ['julieta.aguirre', 'E', 12, 9, 3, 0], ['leandro.iglesias', 'E', 2, 2, 0, 0],
  ['luca.bustamante', 'E', 1, 0, 0, 1], ['luciana.antunez', 'E', 1, 1, 0, 0], ['martina.gomez', 'E', 1, 1, 0, 0],
  ['mayra.matrangulo', 'E', 1, 1, 0, 0], ['melania.moyano', 'E', 4, 2, 2, 0], ['milagros.oviedo', 'E', 29, 19, 8, 2],
  ['nancy.farias', 'E', 28, 25, 2, 1], ['noelia.farias', 'E', 1, 1, 0, 0], ['sol.maldonado', 'E', 1, 1, 0, 0],
  ['yamila.vega', 'E', 8, 5, 3, 0], ['yazmin.abrego', 'E', 17, 16, 0, 1], ['yesica.varela', 'E', 17, 15, 1, 1],
  ['antonella.correa', 'F', 1, 0, 1, 0], ['barbara.gatica', 'F', 11, 10, 1, 0], ['carla.perez', 'F', 4, 4, 0, 0],
  ['david.bosio', 'F', 17, 16, 1, 0], ['elodina.barrera', 'F', 34, 21, 7, 6], ['gabriel.aguirre', 'F', 9, 2, 7, 0],
  ['isabel.leiva', 'F', 7, 5, 0, 2], ['martina.torres', 'F', 35, 28, 3, 4], ['mondel.gomez', 'F', 13, 6, 6, 1],
  ['paola.escalzo', 'F', 5, 4, 1, 0], ['regina.olmedo', 'F', 19, 17, 2, 0], ['santiago.repiso', 'F', 17, 8, 8, 1],
].map(([name, shift, totalEvents, correctlyAssignedResources, incorrectlyAssignedResources, unassignedResources]) => (
  operator(name, shift, totalEvents, correctlyAssignedResources, incorrectlyAssignedResources, unassignedResources)
))

const outsideAdjustments = (rows) => new Map(rows.map(([name, shift, totalEvents, correctlyAssignedResources, incorrectlyAssignedResources, unassignedResources]) => [
  `${name}|${shift}`,
  { totalEvents, correctlyAssignedResources, incorrectlyAssignedResources, unassignedResources },
]))

const excludeOutsideQuadrant = (operators, adjustments) => operators.map((item) => {
  const excluded = adjustments.get(item.id)
  if (!excluded) return item
  return {
    ...item,
    totalEvents: item.totalEvents - excluded.totalEvents,
    correctlyAssignedResources: item.correctlyAssignedResources - excluded.correctlyAssignedResources,
    incorrectlyAssignedResources: item.incorrectlyAssignedResources - excluded.incorrectlyAssignedResources,
    unassignedResources: item.unassignedResources - excluded.unassignedResources,
  }
}).filter((item) => item.totalEvents > 0)

const outsideNovember14And15 = outsideAdjustments([
  ['antonella.correa', 'F', 2, 1, 1, 0], ['martina.torres', 'D', 1, 0, 1, 0], ['malena.rosa', 'D', 3, 0, 2, 1],
  ['antonella.cueva', 'D', 3, 2, 1, 0], ['julian.albaro', 'D', 1, 1, 0, 0], ['mayco.patino', 'D', 3, 1, 1, 1],
  ['mateo.acosta', 'D', 1, 1, 0, 0], ['ana.gomez', 'D', 2, 1, 1, 0], ['lorena.soria', 'B', 2, 0, 1, 1],
  ['rocio.ferreyra', 'B', 2, 0, 0, 2], ['julieta.rivarola', 'B', 1, 1, 0, 0], ['celeste.suarez', 'B', 2, 0, 1, 1],
  ['rocio.fuentecilla', 'B', 4, 1, 1, 2], ['ismael.farias', 'B', 1, 0, 1, 0], ['delfina.paz', 'B', 2, 0, 0, 2],
  ['agostina.cabral', 'E', 1, 1, 0, 0], ['milagros.oviedo', 'E', 1, 1, 0, 0], ['victoria.barraza', 'E', 1, 0, 1, 0],
  ['nancy.farias', 'E', 3, 0, 1, 2], ['alexander.montaño', 'E', 1, 0, 0, 1], ['facundo.barrionuevo', 'E', 1, 1, 0, 0], ['david.bosio', 'F', 1, 0, 0, 1],
  ['santiago.repiso', 'F', 1, 0, 0, 1], ['daniela.gonzalez', 'D', 1, 1, 0, 0], ['antonella.carollo', 'D', 1, 0, 1, 0],
  ['luisiana.unamuno', 'B', 1, 0, 0, 1], ['nicolas.uliarte', 'B', 1, 0, 0, 1], ['fabricio.cabral', 'B', 1, 0, 1, 0],
  ['hernan.fuentes', 'B', 2, 2, 0, 0], ['paola.escalzo', 'F', 1, 0, 0, 1], ['martina.torres', 'F', 2, 0, 0, 2],
  ['gabriel.aguirre', 'F', 1, 1, 0, 0], ['julian.albaro', 'F', 3, 0, 2, 1], ['mondel.gomez', 'F', 1, 0, 0, 1],
])

const outsideNovember16And17 = outsideAdjustments([
  ['agostina.cabral', 'E', 1, 0, 1, 0], ['regina.olmedo', 'C', 1, 0, 0, 1], ['rocio.vidart', 'C', 1, 0, 1, 0],
  ['mayra.matrangulo', 'C', 1, 1, 0, 0], ['milena.quinteros', 'C', 1, 0, 0, 1], ['sofia.gonzalez', 'C', 1, 1, 0, 0],
  ['sofia.jabour', 'C', 4, 2, 1, 1], ['nicolas.murua', 'C', 1, 0, 1, 0], ['valentina.gomez', 'A', 3, 0, 2, 1],
  ['florencia.ojeda', 'A', 1, 1, 0, 0], ['ismael.farias', 'A', 1, 0, 0, 1], ['nancy.farias', 'E', 2, 0, 1, 1],
  ['facundo.barrionuevo', 'E', 1, 0, 0, 1], ['ana.varela', 'C', 2, 1, 1, 0], ['tiziana.martinez', 'C', 1, 0, 1, 0],
  ['noelia.farias', 'C', 1, 1, 0, 0], ['agustina.amaya', 'A', 1, 1, 0, 0], ['santiago.guzman', 'A', 2, 1, 0, 1],
  ['gabriel.diaz', 'A', 1, 0, 1, 0], ['noelia.gorosito', 'A', 1, 0, 1, 0], ['julian.albaro', 'F', 2, 2, 0, 0], ['carla.perez', 'F', 1, 1, 0, 0],
])

const outsideNovember22And23 = outsideAdjustments([
  ['isabel.leiva', 'F', 2, 1, 0, 1], ['malena.rosa', 'D', 3, 3, 0, 0], ['wilda.ponce', 'D', 1, 1, 0, 0],
  ['carolina.rosso', 'D', 2, 1, 0, 1], ['julieta.rivarola', 'B', 2, 1, 0, 1], ['fabricio.cabral', 'B', 2, 0, 2, 0],
  ['rocio.ferreyra', 'B', 2, 0, 1, 1], ['luz.nieto', 'B', 3, 1, 1, 1], ['rocio.fuentecilla', 'B', 2, 1, 1, 0],
  ['luisiana.unamuno', 'B', 1, 0, 0, 1], ['maria.criado', 'F', 3, 0, 2, 1], ['julian.albaro', 'F', 1, 1, 0, 0],
  ['david.bosio', 'F', 2, 1, 1, 0], ['paola.escalzo', 'F', 3, 0, 0, 3], ['gabriel.aguirre', 'F', 2, 1, 0, 1],
  ['elodina.barrera', 'F', 1, 1, 0, 0], ['guada.gomez', 'D', 2, 2, 0, 0], ['gabriel.aguirre', 'D', 1, 0, 1, 0],
  ['milena.quinteros', 'D', 1, 0, 1, 0], ['cintia.ramos', 'D', 1, 1, 0, 0], ['veronica.paz', 'D', 1, 1, 0, 0],
  ['hernan.fuentes', 'E', 3, 0, 1, 2], ['nancy.farias', 'E', 2, 0, 0, 2], ['yazmin.abrego', 'E', 3, 3, 0, 0],
  ['florencia.ojeda', 'E', 2, 0, 0, 2], ['mia.ledesma', 'E', 1, 1, 0, 0], ['daniela.gonzalez', 'E', 1, 0, 0, 1],
  ['camila.quevedo', 'E', 1, 0, 0, 1], ['franco.barrionuevo', 'E', 1, 1, 0, 0], ['julieta.aguirre', 'E', 1, 0, 0, 1],
])

const december14And15Operators = [
  ['agostina.ledezma', 'A', 7, 6, 1, 0], ['agustina.amaya', 'A', 12, 8, 4, 0], ['deborah.juarez', 'A', 2, 2, 0, 0], ['florencia.ojeda', 'A', 2, 2, 0, 0], ['florencia.rosso', 'A', 19, 17, 2, 0], ['ismael.farias', 'A', 1, 1, 0, 0], ['lisandro.rosales', 'A', 3, 3, 0, 0], ['macarena.basualdo', 'A', 22, 22, 0, 0], ['maria.criado', 'A', 2, 0, 2, 0], ['mayra.matrangulo', 'A', 1, 1, 0, 0], ['melisa.bonaldi', 'A', 23, 22, 1, 0], ['melisa.torres', 'A', 7, 7, 0, 0], ['noelia.farias', 'A', 1, 1, 0, 0], ['noelia.gorosito', 'A', 18, 18, 0, 0], ['rocio.ferreyra', 'A', 15, 12, 3, 0], ['santiago.guzman', 'A', 15, 14, 1, 0], ['sasha.ochoa', 'A', 4, 4, 0, 0], ['sofia.gonzalez', 'A', 1, 1, 0, 0], ['sol.maldonado', 'A', 16, 16, 0, 0], ['valentina.gomez', 'A', 10, 8, 2, 0], ['virginia.herrera', 'A', 3, 2, 1, 0],
  ['agostina.cabral', 'C', 1, 1, 0, 0], ['ana.varela', 'C', 1, 1, 0, 0], ['carolina.rosso', 'C', 15, 15, 0, 0], ['daniela.gonzalez', 'C', 2, 1, 1, 0], ['delfina.paz', 'C', 16, 16, 0, 0], ['gabriela.colazo', 'C', 2, 2, 0, 0], ['gonzalo.canut', 'C', 28, 27, 1, 0], ['ismael.farias', 'C', 8, 7, 1, 0], ['ivon.ocaño', 'C', 26, 25, 1, 0], ['jazmin.orioni', 'C', 33, 29, 3, 1], ['luis.baigorria', 'C', 18, 18, 0, 0], ['martina.gomez', 'C', 1, 1, 0, 0], ['mayra.matrangulo', 'C', 32, 26, 6, 0], ['nicolas.gonzalez', 'C', 1, 1, 0, 0], ['nicolas.murua', 'C', 44, 43, 1, 0], ['noelia.farias', 'C', 13, 12, 1, 0], ['regina.olmedo', 'C', 41, 32, 9, 0], ['sofia.gonzalez', 'C', 26, 24, 2, 0], ['yamila.vega', 'C', 2, 2, 0, 0],
  ['agostina.cabral', 'E', 11, 11, 0, 0], ['agostina.diaz', 'E', 10, 9, 1, 0], ['agustina.claucich', 'E', 1, 1, 0, 0], ['alexander.montaño', 'E', 23, 23, 0, 0], ['camila.quevedo', 'E', 18, 18, 0, 0], ['carla.lopez', 'E', 7, 5, 0, 2], ['daniela.gonzalez', 'E', 19, 17, 2, 0], ['gabriela.colazo', 'E', 12, 12, 0, 0], ['julieta.rivarola', 'E', 6, 6, 0, 0], ['leandro.iglesias', 'E', 1, 1, 0, 0], ['malena.arreguez', 'E', 1, 0, 1, 0], ['maria.criado', 'E', 1, 0, 0, 1], ['nancy.farias', 'E', 5, 5, 0, 0], ['rocio.vidart', 'E', 1, 1, 0, 0], ['yamila.vega', 'E', 26, 26, 0, 0],
  ['alan.olivero', 'F', 4, 4, 0, 0], ['barbara.gatica', 'F', 8, 6, 2, 0], ['david.bosio', 'F', 4, 4, 0, 0], ['delia.baigorria', 'F', 4, 4, 0, 0], ['gabriel.aguirre', 'F', 15, 13, 0, 2], ['isabel.leiva', 'F', 8, 7, 1, 0], ['jesica.lopez', 'F', 1, 1, 0, 0], ['julian.albaro', 'F', 3, 2, 1, 0], ['nahuel.ribaudo', 'F', 10, 9, 0, 1], ['nicolas.murua', 'F', 9, 9, 0, 0], ['paola.escalzo', 'F', 3, 3, 0, 0], ['santiago.repiso', 'F', 7, 7, 0, 0],
].map(([name, shift, totalEvents, correctlyAssignedResources, incorrectlyAssignedResources, unassignedResources]) => (
  operator(name, shift, totalEvents, correctlyAssignedResources, incorrectlyAssignedResources, unassignedResources)
))

const december16And17Operators = [
  ['agustina.amaya', 'B', 10, 10, 0, 0], ['antonella.carollo', 'B', 3, 3, 0, 0], ['celeste.suarez', 'B', 8, 6, 2, 0], ['delfina.paz', 'B', 21, 18, 3, 0], ['fabricio.cabral', 'B', 6, 6, 0, 0], ['gabriel.diaz', 'B', 17, 17, 0, 0], ['hernan.fuentes', 'B', 9, 9, 0, 0], ['ismael.farias', 'B', 2, 2, 0, 0], ['ismael.zamuz', 'B', 1, 1, 0, 0], ['jazmin.ramirez', 'B', 6, 5, 1, 0], ['josue.chazarreta', 'B', 10, 10, 0, 0], ['juan.esquibel', 'B', 43, 39, 4, 0], ['julieta.reynoso', 'B', 11, 10, 1, 0], ['julieta.rivarola', 'B', 15, 13, 2, 0], ['luz.nieto', 'B', 18, 18, 0, 0], ['maria.sanchez', 'B', 11, 11, 0, 0], ['nicolas.gonzalez', 'B', 4, 4, 0, 0], ['nicolas.uliarte', 'B', 1, 1, 0, 0], ['rocio.fuentecilla', 'B', 20, 20, 0, 0], ['wanda.peralta', 'B', 2, 2, 0, 0],
  ['ana.gomez', 'D', 26, 26, 0, 0], ['antonella.carollo', 'D', 2, 2, 0, 0], ['antonella.cueva', 'D', 16, 16, 0, 0], ['carolina.rosso', 'D', 2, 2, 0, 0], ['dahyana.zamorano', 'D', 2, 2, 0, 0], ['florencia.montoya', 'D', 3, 3, 0, 0], ['gabriel.aguirre', 'D', 7, 7, 0, 0], ['guadalupe.gomez', 'D', 41, 37, 4, 0], ['ismael.farias', 'D', 12, 11, 1, 0], ['ismael.zamuz', 'D', 24, 24, 0, 0], ['luciana.antunez', 'D', 1, 1, 0, 0], ['martina.gomez', 'D', 24, 22, 1, 1], ['mateo.acosta', 'D', 25, 23, 2, 0], ['mayco.patino', 'D', 24, 22, 2, 0], ['milena.quinteros', 'D', 23, 21, 1, 1], ['sofia.jabour', 'D', 2, 2, 0, 0], ['veronica.paz', 'D', 27, 22, 4, 1], ['victoria.barraza', 'D', 22, 17, 4, 1], ['wilda.ponce', 'D', 27, 25, 2, 0],
  ['agostina.cabral', 'E', 7, 7, 0, 0], ['agostina.diaz', 'E', 5, 5, 0, 0], ['agustina.claucich', 'E', 7, 6, 1, 0], ['alexander.montaño', 'E', 18, 18, 0, 0], ['ana.gomez', 'E', 5, 4, 1, 0], ['camila.quevedo', 'E', 10, 9, 1, 0], ['daniela.gonzalez', 'E', 8, 7, 1, 0], ['gabriela.colazo', 'E', 10, 9, 1, 0], ['julieta.rivarola', 'E', 1, 1, 0, 0], ['nancy.farias', 'E', 15, 13, 1, 1], ['yamila.vega', 'E', 16, 12, 4, 0],
  ['alan.olivero', 'F', 8, 8, 0, 0], ['barbara.gatica', 'F', 17, 15, 2, 0], ['david.bosio', 'F', 19, 14, 3, 2], ['delia.baigorria', 'F', 19, 19, 0, 0], ['florencia.ojeda', 'F', 12, 12, 0, 0], ['gabriel.aguirre', 'F', 24, 23, 0, 1], ['isabel.leiva', 'F', 10, 10, 0, 0], ['julian.albaro', 'F', 14, 12, 2, 0], ['nahuel.ribaudo', 'F', 34, 32, 2, 0], ['paola.escalzo', 'F', 5, 4, 1, 0], ['santiago.repiso', 'F', 17, 16, 1, 0], ['sofia.jabour', 'F', 1, 1, 0, 0], ['sofia.sanabria', 'F', 5, 5, 0, 0], ['yesica.varela', 'F', 6, 6, 0, 0],
].map(([name, shift, totalEvents, correctlyAssignedResources, incorrectlyAssignedResources, unassignedResources]) => (
  operator(name, shift, totalEvents, correctlyAssignedResources, incorrectlyAssignedResources, unassignedResources)
))

const december19And20Operators = [
  ['agostina.ledezma', 'A', 20, 17, 3, 0], ['deborah.juarez', 'A', 11, 10, 1, 0], ['florencia.rosso', 'A', 11, 11, 0, 0], ['maria.criado', 'A', 1, 1, 0, 0], ['melisa.bonaldi', 'A', 16, 15, 1, 0], ['melisa.torres', 'A', 8, 8, 0, 0], ['noelia.gorosito', 'A', 26, 22, 4, 0], ['pilar.zalazar', 'A', 1, 1, 0, 0], ['santiago.guzman', 'A', 11, 11, 0, 0], ['sofia.jabour', 'A', 1, 1, 0, 0], ['valentina.gomez', 'A', 6, 6, 0, 0],
  ['celeste.suarez', 'B', 5, 5, 0, 0], ['delfina.paz', 'B', 12, 12, 0, 0], ['fabricio.cabral', 'B', 41, 38, 3, 0], ['gabriel.diaz', 'B', 7, 7, 0, 0], ['hernan.fuentes', 'B', 3, 3, 0, 0], ['ismael.farias', 'B', 6, 6, 0, 0], ['jazmin.ramirez', 'B', 7, 7, 0, 0], ['julieta.reynoso', 'B', 3, 2, 0, 1], ['julieta.rivarola', 'B', 6, 6, 0, 0], ['lucas.reinozo', 'B', 1, 1, 0, 0], ['luz.nieto', 'B', 14, 14, 0, 0], ['marcelo.nacif', 'B', 1, 1, 0, 0], ['maria.sanchez', 'B', 5, 2, 3, 0], ['milena.quinteros', 'B', 1, 1, 0, 0], ['morena.quintero', 'B', 1, 1, 0, 0], ['nicolas.gonzalez', 'B', 2, 1, 1, 0], ['rocio.fuentecilla', 'B', 8, 8, 0, 0],
  ['ana.varela', 'C', 1, 1, 0, 0], ['carla.lopez', 'C', 1, 1, 0, 0], ['daniela.gonzalez', 'C', 2, 2, 0, 0], ['facundo.barrionuevo', 'C', 1, 1, 0, 0], ['gonzalo.canut', 'C', 16, 16, 0, 0], ['ivon.ocaño', 'C', 16, 13, 3, 0], ['jazmin.orioni', 'C', 20, 17, 3, 0], ['luz.nieto', 'C', 9, 8, 0, 1], ['martina.guzman', 'C', 11, 10, 1, 0], ['mateo.acosta', 'C', 9, 8, 1, 0], ['mayra.matrangulo', 'C', 12, 7, 5, 0], ['nicolas.murua', 'C', 24, 24, 0, 0], ['regina.olmedo', 'C', 13, 7, 6, 0], ['sofia.gonzalez', 'C', 13, 12, 1, 0], ['sofia.jabour', 'C', 32, 30, 2, 0],
  ['ana.gomez', 'D', 32, 32, 0, 0], ['antonella.carollo', 'D', 1, 1, 0, 0], ['antonella.cueva', 'D', 9, 9, 0, 0], ['cintia.ramos', 'D', 5, 5, 0, 0], ['dahyana.zamorano', 'D', 1, 1, 0, 0], ['florencia.montoya', 'D', 1, 0, 0, 1], ['ismael.farias', 'D', 16, 15, 1, 0], ['ismael.zamuz', 'D', 16, 16, 0, 0], ['julian.albaro', 'D', 1, 1, 0, 0], ['mateo.acosta', 'D', 7, 6, 0, 1], ['mayco.patino', 'D', 16, 15, 1, 0], ['milena.quinteros', 'D', 13, 13, 0, 0], ['valeria.marquez', 'D', 4, 4, 0, 0], ['veronica.paz', 'D', 20, 20, 0, 0], ['victoria.barraza', 'D', 3, 2, 0, 1], ['wilda.ponce', 'D', 15, 14, 1, 0],
  ['agostina.cabral', 'E', 33, 31, 2, 0], ['agostina.diaz', 'E', 30, 29, 1, 0], ['agostina.ledezma', 'E', 1, 1, 0, 0], ['agustina.claucich', 'E', 17, 17, 0, 0], ['alexander.montaño', 'E', 25, 22, 1, 2], ['barbara.gatica', 'E', 10, 10, 0, 0], ['camila.quevedo', 'E', 61, 60, 1, 0], ['carla.lopez', 'E', 29, 23, 1, 5], ['constanza.roldan', 'E', 5, 3, 0, 2], ['daniela.gonzalez', 'E', 57, 52, 3, 2], ['david.bosio', 'E', 18, 14, 4, 0], ['fabricio.cabral', 'E', 1, 1, 0, 0], ['facundo.barrionuevo', 'E', 72, 71, 1, 0], ['florencia.rosso', 'E', 1, 1, 0, 0], ['gabriela.colazo', 'E', 35, 33, 1, 1], ['julieta.aguirre', 'E', 3, 3, 0, 0], ['luz.nieto', 'E', 7, 7, 0, 0], ['maria.sanchez', 'E', 1, 1, 0, 0], ['melisa.torres', 'E', 1, 1, 0, 0], ['nancy.farias', 'E', 23, 21, 1, 1], ['nicolas.gonzalez', 'E', 3, 2, 0, 1], ['santiago.alba', 'E', 1, 1, 0, 0], ['valentina.gomez', 'E', 1, 1, 0, 0], ['yamila.vega', 'E', 59, 58, 1, 0], ['yesica.varela', 'E', 6, 5, 1, 0],
  ['agustina.amaya', 'F', 3, 3, 0, 0], ['barbara.gatica', 'F', 8, 8, 0, 0], ['david.bosio', 'F', 1, 1, 0, 0], ['gabriel.aguirre', 'F', 4, 2, 2, 0], ['isabel.leiva', 'F', 2, 2, 0, 0], ['julian.albaro', 'F', 4, 4, 0, 0], ['nahuel.ribaudo', 'F', 9, 7, 0, 2], ['paola.escalzo', 'F', 1, 1, 0, 0], ['santiago.repiso', 'F', 3, 3, 0, 0], ['sofia.sanabria', 'F', 11, 9, 2, 0],
].map(([name, shift, totalEvents, correctlyAssignedResources, incorrectlyAssignedResources, unassignedResources]) => (
  operator(name, shift, totalEvents, correctlyAssignedResources, incorrectlyAssignedResources, unassignedResources)
))

const december20And21Operators = [
  ['celeste.suarez', 'B', 5, 5, 0, 0], ['dahyana.zamorano', 'B', 1, 1, 0, 0], ['delfina.paz', 'B', 25, 25, 0, 0], ['fabricio.cabral', 'B', 68, 64, 4, 0], ['gabriel.diaz', 'B', 11, 11, 0, 0], ['hernan.fuentes', 'B', 10, 10, 0, 0], ['ismael.farias', 'B', 6, 6, 0, 0], ['jazmin.ramirez', 'B', 15, 15, 0, 0], ['julieta.reynoso', 'B', 6, 5, 0, 1], ['julieta.rivarola', 'B', 13, 13, 0, 0], ['lucas.reinozo', 'B', 1, 1, 0, 0], ['luz.nieto', 'B', 28, 26, 2, 0], ['marcelo.nacif', 'B', 1, 1, 0, 0], ['maria.sanchez', 'B', 9, 6, 3, 0], ['milena.quinteros', 'B', 1, 1, 0, 0], ['morena.quintero', 'B', 1, 1, 0, 0], ['nicolas.gonzalez', 'B', 2, 1, 1, 0], ['nicolas.uliarte', 'B', 7, 7, 0, 0], ['rocio.fuentecilla', 'B', 19, 19, 0, 0],
  ['ana.gomez', 'D', 37, 37, 0, 0], ['antonella.carollo', 'D', 3, 3, 0, 0], ['antonella.cueva', 'D', 9, 9, 0, 0], ['carolina.rosso', 'D', 10, 10, 0, 0], ['cintia.ramos', 'D', 17, 17, 0, 0], ['dahyana.zamorano', 'D', 2, 2, 0, 0], ['florencia.montoya', 'D', 2, 1, 0, 1], ['gabriel.aguirre', 'D', 2, 2, 0, 0], ['guadalupe.gomez', 'D', 16, 14, 1, 1], ['guadalupe.nuñez', 'D', 1, 1, 0, 0], ['ismael.farias', 'D', 16, 15, 1, 0], ['ismael.zamuz', 'D', 29, 29, 0, 0], ['ivon.ocaño', 'D', 1, 1, 0, 0], ['julian.albaro', 'D', 1, 1, 0, 0], ['luis.baigorria', 'D', 17, 17, 0, 0], ['marcelo.nacif', 'D', 1, 1, 0, 0], ['mateo.acosta', 'D', 26, 25, 0, 1], ['mayco.patino', 'D', 34, 31, 3, 0], ['milena.quinteros', 'D', 24, 24, 0, 0], ['valeria.marquez', 'D', 4, 4, 0, 0], ['veronica.paz', 'D', 36, 36, 0, 0], ['victoria.barraza', 'D', 3, 2, 0, 1], ['wilda.ponce', 'D', 23, 22, 1, 0],
  ['agostina.cabral', 'E', 33, 31, 2, 0], ['agostina.diaz', 'E', 19, 19, 0, 0], ['agustina.claucich', 'E', 9, 9, 0, 0], ['camila.quevedo', 'E', 30, 30, 0, 0], ['carla.lopez', 'E', 16, 12, 1, 3], ['constanza.roldan', 'E', 2, 2, 0, 0], ['daniela.gonzalez', 'E', 28, 24, 2, 2], ['fabricio.cabral', 'E', 1, 1, 0, 0], ['facundo.barrionuevo', 'E', 38, 37, 1, 0], ['gabriela.colazo', 'E', 18, 17, 1, 0], ['julieta.aguirre', 'E', 3, 3, 0, 0], ['maria.sanchez', 'E', 1, 1, 0, 0], ['nancy.farias', 'E', 20, 19, 1, 0], ['nicolas.gonzalez', 'E', 3, 2, 0, 1], ['santiago.alba', 'E', 1, 1, 0, 0], ['yamila.vega', 'E', 37, 36, 1, 0], ['yesica.varela', 'E', 6, 5, 1, 0],
  ['agustina.amaya', 'F', 7, 7, 0, 0], ['alan.olivero', 'F', 2, 2, 0, 0], ['barbara.gatica', 'F', 22, 22, 0, 0], ['david.bosio', 'F', 20, 18, 1, 1], ['gabriel.aguirre', 'F', 18, 14, 4, 0], ['isabel.leiva', 'F', 7, 6, 1, 0], ['julian.albaro', 'F', 12, 12, 0, 0], ['nahuel.ribaudo', 'F', 40, 36, 2, 2], ['paola.escalzo', 'F', 3, 2, 0, 1], ['santiago.repiso', 'F', 16, 13, 3, 0], ['sofia.sanabria', 'F', 32, 31, 1, 0],
].map(([name, shift, totalEvents, correctlyAssignedResources, incorrectlyAssignedResources, unassignedResources]) => (
  operator(name, shift, totalEvents, correctlyAssignedResources, incorrectlyAssignedResources, unassignedResources)
))

const december26And27Operators = [
  ["celeste.suarez", 'B', 6, 5, 1, 0],
  ["delfina.paz", 'B', 28, 26, 2, 0],
  ["fabricio.cabral", 'B', 43, 42, 1, 0],
  ["gabriel.diaz", 'B', 17, 17, 0, 0],
  ["hernan.fuentes", 'B', 16, 15, 1, 0],
  ["ismael.farias", 'B', 5, 5, 0, 0],
  ["jazmin.ramirez", 'B', 8, 8, 0, 0],
  ["julieta.reynoso", 'B', 3, 3, 0, 0],
  ["julieta.rivarola", 'B', 16, 16, 0, 0],
  ["luz.nieto", 'B', 13, 12, 1, 0],
  ["maria.sanchez", 'B', 3, 3, 0, 0],
  ["milena.quinteros", 'B', 1, 1, 0, 0],
  ["nicolas.uliarte", 'B', 8, 8, 0, 0],
  ["antonella.carollo", 'D', 4, 3, 1, 0],
  ["antonella.difrancesca", 'D', 9, 9, 0, 0],
  ["carolina.rosso", 'D', 25, 25, 0, 0],
  ["dahyana.zamorano", 'D', 3, 2, 1, 0],
  ["deborah.juarez", 'D', 9, 9, 0, 0],
  ["gabriel.aguirre", 'D', 2, 2, 0, 0],
  ["guadalupe.gomez", 'D', 24, 22, 2, 0],
  ["ismael.farias", 'D', 8, 7, 1, 0],
  ["ismael.zamuz", 'D', 6, 6, 0, 0],
  ["maico.ocaña", 'D', 19, 19, 0, 0],
  ["mateo.acosta", 'D', 40, 39, 1, 0],
  ["mayco.patino", 'D', 28, 25, 2, 1],
  ["milena.quinteros", 'D', 31, 31, 0, 0],
  ["valentina.palmieri", 'D', 3, 3, 0, 0],
  ["valeria.marquez", 'D', 1, 1, 0, 0],
  ["veronica.paz", 'D', 24, 22, 2, 0],
  ["victoria.barraza", 'D', 16, 13, 3, 0],
  ["wilda.ponce", 'D', 36, 36, 0, 0],
  ["agostina.cabral", 'E', 14, 14, 0, 0],
  ["alexander.montaño", 'E', 7, 7, 0, 0],
  ["camila.quevedo", 'E', 13, 11, 2, 0],
  ["carla.lopez", 'E', 1, 1, 0, 0],
  ["daniela.gonzalez", 'E', 10, 10, 0, 0],
  ["facundo.barrionuevo", 'E', 9, 9, 0, 0],
  ["franco.barrionuevo", 'E', 10, 10, 0, 0],
  ["gabriela.colazo", 'E', 2, 2, 0, 0],
  ["julieta.aguirre", 'E', 2, 2, 0, 0],
  ["nancy.farias", 'E', 15, 15, 0, 0],
  ["alan.olivero", 'F', 3, 3, 0, 0],
  ["barbara.gatica", 'F', 38, 34, 4, 0],
  ["david.bosio", 'F', 29, 22, 7, 0],
  ["delia.baigorria", 'F', 18, 12, 5, 1],
  ["gabriel.aguirre", 'F', 33, 24, 6, 3],
  ["isabel.leiva", 'F', 18, 14, 4, 0],
  ["julian.albaro", 'F', 18, 13, 4, 1],
  ["leonela.jaime", 'F', 15, 14, 0, 1],
  ["mondel.gomez", 'F', 19, 17, 1, 1],
  ["nahuel.ribaudo", 'F', 56, 50, 3, 3],
  ["paola.escalzo", 'F', 5, 3, 1, 1],
  ["santiago.repiso", 'F', 18, 17, 1, 0],
  ["sofia.sanabria", 'F', 25, 19, 5, 1],
].map(([name, shift, totalEvents, correctlyAssignedResources, incorrectlyAssignedResources, unassignedResources]) => (
  operator(name, shift, totalEvents, correctlyAssignedResources, incorrectlyAssignedResources, unassignedResources)
))

export const resourceOperatorsByPeriod = {
  '2026-12-26_2026-12-27': december26And27Operators,
  '2026-12-20_2026-12-21': december20And21Operators,
  '2026-12-19_2026-12-20': december19And20Operators,
  '2026-12-16_2026-12-17': december16And17Operators,
  '2026-12-14_2026-12-15': december14And15Operators,
  '2026-12-12_2026-12-13': december12And13Operators,
  '2026-12-08_2026-12-09': december8And9Operators,
  '2026-12-07_2026-12-08': december7And8Operators,
  '2026-12-02_2026-12-03': december2And3Operators,
  '2026-11-30_2026-12-01': november30AndDecember1Operators,
  '2026-11-28_2026-11-29': november28And29Operators,
  '2026-11-24_2026-11-25': november24And25Operators,
  '2026-11-22_2026-11-23': excludeOutsideQuadrant(november22And23Operators, outsideNovember22And23),
  '2026-11-16_2026-11-17': excludeOutsideQuadrant(november16And17Operators, outsideNovember16And17),
  '2026-11-14_2026-11-15': excludeOutsideQuadrant(november14And15Operators, outsideNovember14And15),
}
