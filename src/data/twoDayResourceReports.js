// Los períodos se publican solo cuando sus datos están completos y validados.
const stats = (totalEvents = 0, correctlyAssignedResources = 0, incorrectlyAssignedResources = 0, unassignedResources = 0) => ({
  totalEvents,
  correctlyAssignedResources,
  incorrectlyAssignedResources,
  unassignedResources,
})

const zoneNames = ['Norte 1', 'Norte 2', 'Este 1', 'Este 2', 'Sur 1', 'Sur 2', 'Centro', 'Oeste']
const addStats = (left, right) => stats(
  left.totalEvents + right.totalEvents,
  left.correctlyAssignedResources + right.correctlyAssignedResources,
  left.incorrectlyAssignedResources + right.incorrectlyAssignedResources,
  left.unassignedResources + right.unassignedResources,
)
const zones = (entries = {}) => {
  const norte1 = addStats(entries['Norte 1'] ?? stats(), entries['Distrito sin asociar'] ?? stats())
  return Object.fromEntries(zoneNames.map((name) => [name, name === 'Norte 1' ? norte1 : entries[name] ?? stats()]))
}

export const twoDayResourceReports = [
  {
    id: '2026-12-12_2026-12-13',
    label: '12/12 – 13/12',
    startDate: '2026-12-12',
    endDate: '2026-12-13',
    zoneNames,
    zoneSectionTitle: 'MÓVILES SIN ASIGNAR POR FRECUENCIA',
    shifts: [
      { shift: 'A', ...stats() },
      { shift: 'B', ...stats(201, 175, 21, 5) },
      { shift: 'C', ...stats() },
      { shift: 'D', ...stats(300, 274, 21, 5) },
      { shift: 'E', ...stats(196, 184, 6, 6) },
      { shift: 'F', ...stats(309, 271, 28, 10) },
    ],
    zoneBreakdown: {
      A: zones(),
      B: zones({
        'Norte 1': stats(28, 23, 4, 1), 'Este 1': stats(42, 37, 5, 0), 'Este 2': stats(35, 28, 6, 1), 'Sur 1': stats(37, 31, 5, 1),
        'Sur 2': stats(11, 9, 1, 1), Centro: stats(21, 20, 0, 1), Oeste: stats(27, 27, 0, 0),
      }),
      C: zones(),
      D: zones({
        'Norte 1': stats(58, 57, 1, 0), 'Este 1': stats(64, 50, 12, 2), 'Este 2': stats(51, 48, 2, 1), 'Sur 1': stats(39, 37, 2, 0),
        'Sur 2': stats(20, 19, 0, 1), Centro: stats(34, 29, 4, 1), Oeste: stats(34, 34, 0, 0),
      }),
      E: zones({
        'Norte 1': stats(36, 33, 3, 0), 'Norte 2': stats(1, 1, 0, 0), 'Este 1': stats(48, 45, 2, 1), 'Este 2': stats(26, 26, 0, 0),
        'Sur 1': stats(10, 9, 1, 0), 'Sur 2': stats(16, 15, 0, 1), Centro: stats(25, 25, 0, 0), Oeste: stats(34, 30, 0, 4),
      }),
      F: zones({
        'Norte 1': stats(54, 48, 4, 2), 'Este 1': stats(73, 67, 4, 2), 'Este 2': stats(49, 34, 11, 4), 'Sur 1': stats(36, 32, 3, 1),
        'Sur 2': stats(26, 25, 0, 1), Centro: stats(26, 26, 0, 0), Oeste: stats(45, 39, 6, 0),
      }),
    },
    zoneBreakdownNote: 'Los eventos sin cuadrante y sin recurso se excluyen de los totales.',
  },
  {
    id: '2026-12-08_2026-12-09',
    label: '08/12 – 09/12',
    startDate: '2026-12-08',
    endDate: '2026-12-09',
    zoneNames,
    zoneSectionTitle: 'MÓVILES SIN ASIGNAR POR FRECUENCIA',
    shifts: [
      { shift: 'A', ...stats() },
      { shift: 'B', ...stats(175, 160, 15, 0) },
      { shift: 'C', ...stats() },
      { shift: 'D', ...stats(325, 298, 26, 1) },
      { shift: 'E', ...stats(106, 103, 3, 0) },
      { shift: 'F', ...stats(182, 161, 13, 8) },
    ],
    zoneBreakdown: {
      A: zones(),
      B: zones({
        'Norte 1': stats(47, 43, 4, 0), 'Este 1': stats(36, 35, 1, 0), 'Este 2': stats(28, 24, 4, 0), 'Sur 1': stats(19, 16, 3, 0),
        'Sur 2': stats(10, 8, 2, 0), Centro: stats(12, 12, 0, 0), Oeste: stats(23, 22, 1, 0),
      }),
      C: zones(),
      D: zones({
        'Norte 1': stats(68, 63, 5, 0), 'Norte 2': stats(2, 2, 0, 0), 'Este 1': stats(76, 65, 11, 0), 'Este 2': stats(38, 38, 0, 0),
        'Sur 1': stats(41, 36, 5, 0), 'Sur 2': stats(19, 19, 0, 0), Centro: stats(31, 27, 4, 0), Oeste: stats(50, 48, 1, 1),
      }),
      E: zones({
        'Norte 1': stats(16, 15, 1, 0), 'Norte 2': stats(1, 1, 0, 0), 'Este 1': stats(34, 32, 2, 0), 'Este 2': stats(14, 14, 0, 0),
        'Sur 1': stats(12, 12, 0, 0), 'Sur 2': stats(9, 9, 0, 0), Centro: stats(11, 11, 0, 0), Oeste: stats(9, 9, 0, 0),
      }),
      F: zones({
        'Norte 1': stats(40, 37, 3, 0), 'Este 1': stats(41, 39, 0, 2), 'Este 2': stats(26, 21, 3, 2), 'Sur 1': stats(25, 17, 6, 2),
        'Sur 2': stats(5, 4, 1, 0), Centro: stats(16, 15, 0, 1), Oeste: stats(29, 28, 0, 1),
      }),
    },
    zoneBreakdownNote: 'Los eventos sin cuadrante y sin recurso se excluyen de los totales.',
  },
  {
    id: '2026-12-07_2026-12-08',
    label: '07/12 – 08/12',
    startDate: '2026-12-07',
    endDate: '2026-12-08',
    zoneNames,
    zoneSectionTitle: 'MÓVILES SIN ASIGNAR POR FRECUENCIA',
    shifts: [
      { shift: 'A', ...stats(100, 90, 10, 0) },
      { shift: 'B', ...stats(92, 87, 5, 0) },
      { shift: 'C', ...stats(140, 128, 11, 1) },
      { shift: 'D', ...stats(162, 146, 14, 2) },
      { shift: 'E', ...stats(264, 251, 9, 4) },
      { shift: 'F', ...stats(40, 34, 3, 3) },
    ],
    zoneBreakdown: {
      A: zones({
        'Norte 1': stats(15, 13, 2, 0), 'Este 1': stats(24, 22, 2, 0), 'Este 2': stats(20, 16, 4, 0), 'Sur 1': stats(12, 12, 0, 0),
        'Sur 2': stats(5, 5, 0, 0), Centro: stats(9, 8, 1, 0), Oeste: stats(15, 14, 1, 0),
      }),
      B: zones({
        'Norte 1': stats(25, 24, 1, 0), 'Este 1': stats(19, 19, 0, 0), 'Este 2': stats(12, 12, 0, 0), 'Sur 1': stats(9, 8, 1, 0),
        'Sur 2': stats(6, 4, 2, 0), Centro: stats(7, 7, 0, 0), Oeste: stats(14, 13, 1, 0),
      }),
      C: zones({
        'Norte 1': stats(30, 28, 2, 0), 'Norte 2': stats(1, 1, 0, 0), 'Este 1': stats(37, 27, 9, 1), 'Este 2': stats(19, 19, 0, 0),
        'Sur 1': stats(16, 16, 0, 0), 'Sur 2': stats(3, 3, 0, 0), Centro: stats(14, 14, 0, 0), Oeste: stats(20, 20, 0, 0),
      }),
      D: zones({
        'Norte 1': stats(36, 34, 2, 0), 'Este 1': stats(41, 32, 9, 0), 'Este 2': stats(11, 11, 0, 0), 'Sur 1': stats(21, 19, 1, 1),
        'Sur 2': stats(11, 11, 0, 0), Centro: stats(14, 13, 1, 0), Oeste: stats(28, 26, 1, 1),
      }),
      E: zones({
        'Norte 1': stats(47, 43, 3, 1), 'Norte 2': stats(1, 1, 0, 0), 'Este 1': stats(73, 68, 3, 2), 'Este 2': stats(41, 41, 0, 0),
        'Sur 1': stats(29, 28, 1, 0), 'Sur 2': stats(15, 15, 0, 0), Centro: stats(22, 22, 0, 0), Oeste: stats(36, 33, 2, 1),
      }),
      F: zones({
        'Norte 1': stats(8, 7, 1, 0), 'Este 1': stats(5, 4, 0, 1), 'Este 2': stats(11, 9, 1, 1), 'Sur 1': stats(4, 4, 0, 0),
        'Sur 2': stats(2, 1, 1, 0), Centro: stats(2, 2, 0, 0), Oeste: stats(8, 7, 0, 1),
      }),
    },
    zoneBreakdownNote: 'Los eventos sin cuadrante y sin recurso se excluyen de los totales.',
  },
  {
    id: '2026-12-02_2026-12-03',
    label: '02/12 – 03/12',
    startDate: '2026-12-02',
    endDate: '2026-12-03',
    zoneNames,
    zoneSectionTitle: 'MÓVILES SIN ASIGNAR POR FRECUENCIA',
    shifts: [
      { shift: 'A', ...stats(215, 191, 23, 1) },
      { shift: 'B', ...stats() },
      { shift: 'C', ...stats(367, 336, 29, 2) },
      { shift: 'D', ...stats() },
      { shift: 'E', ...stats(185, 176, 9, 0) },
      { shift: 'F', ...stats(83, 64, 16, 3) },
    ],
    zoneBreakdown: {
      A: zones({
        'Norte 1': stats(59, 51, 7, 1), 'Norte 2': stats(3, 3, 0, 0), 'Este 1': stats(44, 39, 5, 0), 'Este 2': stats(32, 29, 3, 0),
        'Sur 1': stats(20, 17, 3, 0), 'Sur 2': stats(9, 9, 0, 0), Centro: stats(24, 23, 1, 0), Oeste: stats(24, 20, 4, 0),
      }),
      B: zones(),
      C: zones({
        'Norte 1': stats(81, 75, 5, 1), 'Norte 2': stats(3, 3, 0, 0), 'Este 1': stats(70, 56, 13, 1), 'Este 2': stats(54, 54, 0, 0),
        'Sur 1': stats(49, 46, 3, 0), 'Sur 2': stats(16, 12, 4, 0), Centro: stats(34, 32, 2, 0), Oeste: stats(60, 58, 2, 0),
      }),
      D: zones(),
      E: zones({
        'Norte 1': stats(30, 29, 1, 0), 'Norte 2': stats(2, 1, 1, 0), 'Este 1': stats(41, 40, 1, 0), 'Este 2': stats(28, 28, 0, 0),
        'Sur 1': stats(21, 20, 1, 0), 'Sur 2': stats(14, 10, 4, 0), Centro: stats(20, 20, 0, 0), Oeste: stats(29, 28, 1, 0),
      }),
      F: zones({
        'Norte 1': stats(12, 9, 3, 0), 'Este 1': stats(24, 13, 10, 1), 'Este 2': stats(12, 12, 0, 0), 'Sur 1': stats(10, 8, 1, 1),
        'Sur 2': stats(3, 3, 0, 0), Centro: stats(6, 5, 1, 0), Oeste: stats(16, 14, 1, 1),
      }),
    },
    zoneBreakdownNote: 'Los eventos sin cuadrante y sin recurso se excluyen de los totales.',
  },
  {
    id: '2026-11-30_2026-12-01',
    label: '30/11 – 01/12',
    startDate: '2026-11-30',
    endDate: '2026-12-01',
    zoneNames,
    zoneSectionTitle: 'MÓVILES SIN ASIGNAR POR FRECUENCIA',
    shifts: [
      { shift: 'A', ...stats() },
      { shift: 'B', ...stats(171, 163, 8, 0) },
      { shift: 'C', ...stats() },
      { shift: 'D', ...stats(296, 270, 22, 4) },
      { shift: 'E', ...stats(101, 83, 12, 6) },
      { shift: 'F', ...stats(120, 93, 22, 5) },
    ],
    zoneBreakdown: {
      A: zones(),
      B: zones({
        'Norte 1': stats(38, 37, 1, 0), 'Este 1': stats(27, 26, 1, 0), 'Este 2': stats(28, 26, 2, 0),
        'Sur 1': stats(19, 18, 1, 0), 'Sur 2': stats(7, 6, 1, 0), Centro: stats(22, 22, 0, 0), Oeste: stats(30, 28, 2, 0),
      }),
      C: zones(),
      D: zones({
        'Norte 1': stats(81, 73, 7, 1), 'Norte 2': stats(1, 1, 0, 0), 'Este 1': stats(41, 39, 1, 1), 'Este 2': stats(47, 45, 2, 0),
        'Sur 1': stats(33, 27, 5, 1), 'Sur 2': stats(18, 18, 0, 0), Centro: stats(26, 21, 5, 0), Oeste: stats(49, 46, 2, 1),
      }),
      E: zones({
        'Norte 1': stats(15, 10, 4, 1), 'Este 1': stats(23, 19, 3, 1), 'Este 2': stats(19, 15, 1, 3),
        'Sur 1': stats(14, 14, 0, 0), 'Sur 2': stats(10, 8, 1, 1), Centro: stats(10, 10, 0, 0), Oeste: stats(10, 7, 3, 0),
      }),
      F: zones({
        'Norte 1': stats(17, 12, 5, 0), 'Este 1': stats(30, 22, 7, 1), 'Este 2': stats(17, 12, 3, 2),
        'Sur 1': stats(16, 12, 2, 2), 'Sur 2': stats(7, 7, 0, 0), Centro: stats(11, 10, 1, 0), Oeste: stats(22, 18, 4, 0),
      }),
    },
    zoneBreakdownNote: 'Los eventos sin cuadrante se excluyen de los totales.',
  },
  {
    id: '2026-11-28_2026-11-29',
    label: '28/11 – 29/11',
    startDate: '2026-11-28',
    endDate: '2026-11-29',
    zoneNames,
    zoneSectionTitle: 'MÓVILES SIN ASIGNAR POR FRECUENCIA',
    shifts: [
      { shift: 'A', ...stats(206, 191, 14, 1) },
      { shift: 'B', ...stats() },
      { shift: 'C', ...stats(344, 312, 30, 2) },
      { shift: 'D', ...stats() },
      { shift: 'E', ...stats(308, 254, 38, 16) },
      { shift: 'F', ...stats(172, 121, 37, 14) },
    ],
    zoneBreakdown: {
      A: zones({
        'Norte 1': stats(37, 35, 2, 0), 'Este 1': stats(46, 44, 2, 0), 'Este 2': stats(24, 23, 1, 0), 'Sur 1': stats(31, 26, 5, 0),
        'Sur 2': stats(12, 12, 0, 0), Centro: stats(26, 22, 3, 1), Oeste: stats(30, 29, 1, 0),
      }),
      B: zones(),
      C: zones({
        'Norte 1': stats(67, 57, 8, 2), 'Norte 2': stats(1, 1, 0, 0), 'Este 1': stats(69, 56, 13, 0), 'Este 2': stats(67, 66, 1, 0),
        'Sur 1': stats(40, 37, 3, 0), 'Sur 2': stats(13, 12, 1, 0), Centro: stats(36, 36, 0, 0), Oeste: stats(51, 47, 4, 0),
      }),
      D: zones(),
      E: zones({
        'Norte 1': stats(61, 38, 12, 11), 'Este 1': stats(64, 63, 1, 0), 'Este 2': stats(42, 40, 2, 0), 'Sur 1': stats(40, 37, 2, 1),
        'Sur 2': stats(23, 18, 4, 1), Centro: stats(27, 27, 0, 0), Oeste: stats(51, 31, 17, 3),
      }),
      F: zones({
        'Norte 1': stats(32, 17, 10, 5), 'Norte 2': stats(1, 1, 0, 0), 'Este 1': stats(45, 32, 10, 3), 'Este 2': stats(28, 15, 10, 3),
        'Sur 1': stats(23, 16, 6, 1), 'Sur 2': stats(12, 12, 0, 0), Centro: stats(11, 11, 0, 0), Oeste: stats(20, 17, 1, 2),
      }),
    },
    zoneBreakdownNote: 'Los eventos sin cuadrante se excluyen de los totales.',
  },
  {
    id: '2026-11-24_2026-11-25',
    label: '24/11 – 25/11',
    startDate: '2026-11-24',
    endDate: '2026-11-25',
    zoneNames,
    zoneSectionTitle: 'MÓVILES SIN ASIGNAR POR FRECUENCIA',
    shifts: [
      { shift: 'A', ...stats(180, 141, 39, 0) },
      { shift: 'B', ...stats() },
      { shift: 'C', ...stats(293, 267, 24, 2) },
      { shift: 'D', ...stats() },
      { shift: 'E', ...stats(136, 110, 19, 7) },
      { shift: 'F', ...stats(71, 52, 10, 9) },
    ],
    zoneBreakdown: {
      A: zones({
        'Norte 1': stats(39, 36, 3, 0), 'Este 1': stats(41, 29, 12, 0), 'Este 2': stats(20, 11, 9, 0), 'Sur 1': stats(28, 25, 3, 0),
        'Sur 2': stats(9, 9, 0, 0), Centro: stats(18, 12, 6, 0), Oeste: stats(25, 19, 6, 0),
      }),
      B: zones(),
      C: zones({
        'Norte 1': stats(63, 54, 9, 0), 'Este 1': stats(53, 43, 9, 1), 'Este 2': stats(36, 36, 0, 0), 'Sur 1': stats(33, 32, 1, 0),
        'Sur 2': stats(15, 13, 2, 0), Centro: stats(41, 39, 1, 1), Oeste: stats(52, 50, 2, 0),
      }),
      D: zones(),
      E: zones({
        'Norte 1': stats(22, 14, 7, 1), 'Norte 2': stats(1, 1, 0, 0), 'Este 1': stats(33, 31, 1, 1), 'Este 2': stats(15, 14, 0, 1),
        'Sur 1': stats(13, 9, 1, 3), 'Sur 2': stats(9, 8, 1, 0), Centro: stats(15, 13, 2, 0), Oeste: stats(28, 20, 7, 1),
      }),
      F: zones({
        'Norte 1': stats(13, 10, 2, 1), 'Norte 2': stats(2, 2, 0, 0), 'Este 1': stats(16, 11, 5, 0), 'Este 2': stats(9, 8, 1, 0),
        'Sur 1': stats(4, 3, 0, 1), 'Sur 2': stats(4, 4, 0, 0), Centro: stats(11, 7, 0, 4), Oeste: stats(12, 7, 2, 3),
      }),
    },
    zoneBreakdownNote: 'Los eventos sin cuadrante se excluyen de los totales.',
  },
  {
    id: '2026-11-22_2026-11-23',
    label: '22/11 – 23/11',
    startDate: '2026-11-22',
    endDate: '2026-11-23',
    zoneNames,
    zoneSectionTitle: 'MÓVILES SIN ASIGNAR POR FRECUENCIA',
    shifts: [
      { shift: 'A', ...stats() },
      { shift: 'B', ...stats(173, 135, 36, 2) },
      { shift: 'C', ...stats() },
      { shift: 'D', ...stats(285, 226, 54, 5) },
      { shift: 'E', ...stats(155, 115, 33, 7) },
      { shift: 'F', ...stats(231, 142, 53, 36) },
    ],
    zoneBreakdown: {
      A: zones(),
      B: zones({
        'Norte 1': stats(11, 8, 3, 0), 'Norte 2': stats(2, 2, 0, 0), 'Este 1': stats(34, 25, 9, 0), 'Este 2': stats(28, 28, 0, 0),
        'Sur 1': stats(23, 20, 3, 0), 'Sur 2': stats(10, 5, 5, 0), Centro: stats(21, 17, 4, 0), Oeste: stats(25, 22, 2, 1),
        'Fuera de cuadrante': stats(12, 3, 5, 4), 'Distrito sin asociar': stats(19, 8, 10, 1),
      }),
      C: zones(),
      D: zones({
        'Norte 1': stats(28, 20, 6, 2), 'Este 1': stats(72, 55, 15, 2), 'Este 2': stats(36, 31, 4, 1), 'Sur 1': stats(44, 36, 8, 0),
        'Sur 2': stats(17, 16, 1, 0), Centro: stats(31, 22, 9, 0), Oeste: stats(30, 25, 5, 0),
        'Fuera de cuadrante': stats(12, 9, 2, 1), 'Distrito sin asociar': stats(27, 21, 6, 0),
      }),
      E: zones({
        'Norte 1': stats(19, 14, 5, 0), 'Este 1': stats(39, 34, 5, 0), 'Este 2': stats(22, 21, 1, 0), 'Sur 1': stats(15, 7, 3, 5),
        'Sur 2': stats(10, 6, 4, 0), Centro: stats(17, 15, 2, 0), Oeste: stats(19, 10, 8, 1),
        'Fuera de cuadrante': stats(15, 5, 1, 9), 'Distrito sin asociar': stats(14, 8, 5, 1),
      }),
      F: zones({
        'Norte 1': stats(20, 16, 1, 3), 'Norte 2': stats(2, 1, 0, 1), 'Este 1': stats(42, 30, 9, 3), 'Este 2': stats(42, 27, 15, 0),
        'Sur 1': stats(28, 18, 5, 5), 'Sur 2': stats(14, 8, 6, 0), Centro: stats(22, 10, 2, 10), Oeste: stats(43, 24, 9, 10),
        'Fuera de cuadrante': stats(14, 5, 3, 6), 'Distrito sin asociar': stats(18, 8, 6, 4),
      }),
    },
    zoneBreakdownNote: 'Los eventos sin cuadrante se excluyen de los totales.',
  },
  {
    id: '2026-11-16_2026-11-17',
    label: '16/11 – 17/11',
    startDate: '2026-11-16',
    endDate: '2026-11-17',
    zoneNames,
    zoneSectionTitle: 'MÓVILES SIN ASIGNAR POR FRECUENCIA',
    shifts: [
      { shift: 'A', ...stats(164, 119, 45, 0) },
      { shift: 'B', ...stats() },
      { shift: 'C', ...stats(286, 200, 82, 4) },
      { shift: 'D', ...stats() },
      { shift: 'E', ...stats(85, 60, 23, 2) },
      { shift: 'F', ...stats(104, 68, 23, 13) },
    ],
    zoneBreakdown: {
      A: zones({
        'Norte 1': stats(15, 14, 1, 0), 'Norte 2': stats(1, 1, 0, 0), 'Este 1': stats(36, 28, 8, 0), 'Este 2': stats(19, 13, 6, 0),
        'Sur 1': stats(20, 14, 6, 0), 'Sur 2': stats(7, 4, 3, 0), Centro: stats(23, 16, 7, 0), Oeste: stats(29, 18, 11, 0),
        'Fuera de cuadrante': stats(10, 3, 4, 3), 'Distrito sin asociar': stats(14, 11, 3, 0),
      }),
      B: zones(),
      C: zones({
        'Norte 1': stats(33, 25, 7, 1), 'Norte 2': stats(4, 1, 3, 0), 'Este 1': stats(50, 39, 10, 1), 'Este 2': stats(40, 31, 9, 0),
        'Sur 1': stats(37, 22, 15, 0), 'Sur 2': stats(22, 19, 3, 0), Centro: stats(33, 25, 8, 0), Oeste: stats(40, 25, 15, 0),
        'Fuera de cuadrante': stats(14, 6, 5, 3), 'Distrito sin asociar': stats(27, 13, 12, 2),
      }),
      D: zones(),
      E: zones({
        'Norte 1': stats(6, 6, 0, 0), 'Este 1': stats(23, 16, 7, 0), 'Este 2': stats(6, 3, 3, 0), 'Sur 1': stats(8, 8, 0, 0),
        'Sur 2': stats(9, 8, 1, 0), Centro: stats(13, 6, 7, 0), Oeste: stats(12, 12, 0, 0),
        'Fuera de cuadrante': stats(4, 0, 2, 2), 'Distrito sin asociar': stats(8, 1, 5, 2),
      }),
      F: zones({
        'Norte 1': stats(12, 9, 3, 0), 'Norte 2': stats(2, 1, 1, 0), 'Este 1': stats(33, 21, 10, 2), 'Este 2': stats(16, 13, 2, 1),
        'Sur 1': stats(19, 12, 2, 5), 'Sur 2': stats(3, 2, 0, 1), Centro: stats(12, 7, 3, 2), Oeste: stats(2, 1, 1, 0),
        'Fuera de cuadrante': stats(3, 3, 0, 0), 'Distrito sin asociar': stats(5, 2, 1, 2),
      }),
    },
    zoneBreakdownNote: 'Los eventos sin cuadrante se excluyen de los totales.',
  },
  {
    id: '2026-11-14_2026-11-15',
    label: '14/11 – 15/11',
    startDate: '2026-11-14',
    endDate: '2026-11-15',
    zoneNames,
    zoneSectionTitle: 'MÓVILES SIN ASIGNAR POR FRECUENCIA',
    shifts: [
      { shift: 'A', ...stats() },
      { shift: 'B', ...stats(206, 155, 40, 11) },
      { shift: 'C', ...stats() },
      { shift: 'D', ...stats(395, 270, 114, 11) },
      { shift: 'E', ...stats(129, 101, 26, 2) },
      { shift: 'F', ...stats(332, 171, 109, 52) },
    ],
    zoneBreakdown: {
      A: zones(),
      B: zones({
        'Norte 1': stats(18, 14, 4, 0), 'Norte 2': stats(1, 1, 0, 0), 'Este 1': stats(49, 34, 13, 2), 'Este 2': stats(38, 34, 2, 2),
        'Sur 1': stats(19, 17, 1, 1), 'Sur 2': stats(9, 5, 4, 0), Centro: stats(27, 17, 6, 4), Oeste: stats(25, 19, 5, 1),
        'Fuera de cuadrante': stats(19, 4, 5, 10), 'Distrito sin asociar': stats(20, 14, 5, 1),
      }),
      C: zones(),
      D: zones({
        'Norte 1': stats(48, 36, 11, 1), 'Norte 2': stats(2, 1, 1, 0), 'Este 1': stats(102, 63, 33, 6), 'Este 2': stats(69, 52, 17, 0),
        'Sur 1': stats(35, 25, 9, 1), 'Sur 2': stats(18, 2, 15, 1), Centro: stats(39, 28, 10, 1), Oeste: stats(45, 35, 9, 1),
        'Fuera de cuadrante': stats(16, 7, 7, 2), 'Distrito sin asociar': stats(37, 28, 9, 0),
      }),
      E: zones({
        'Norte 1': stats(11, 8, 3, 0), 'Este 1': stats(35, 24, 10, 1), 'Este 2': stats(20, 13, 7, 0), 'Sur 1': stats(16, 15, 1, 0),
        'Sur 2': stats(7, 6, 1, 0), Centro: stats(11, 10, 1, 0), Oeste: stats(20, 19, 1, 0),
        'Fuera de cuadrante': stats(8, 3, 2, 3), 'Distrito sin asociar': stats(9, 6, 2, 1),
      }),
      F: zones({
        'Norte 1': stats(29, 18, 6, 5), 'Norte 2': stats(2, 2, 0, 0), 'Este 1': stats(79, 42, 31, 6), 'Este 2': stats(52, 19, 30, 3),
        'Sur 1': stats(41, 16, 5, 20), 'Sur 2': stats(17, 10, 4, 3), Centro: stats(35, 19, 9, 7), Oeste: stats(55, 31, 17, 7),
        'Fuera de cuadrante': stats(12, 2, 3, 7), 'Distrito sin asociar': stats(22, 14, 7, 1),
      }),
    },
    zoneBreakdownNote: 'Los eventos sin cuadrante se excluyen de los totales.',
  },
]

/* Archivo temporal de períodos anteriores, sin publicar en la aplicación.
  {
    id: '2026-11-02_2026-11-03',
    label: '02/11 – 03/11',
    startDate: '2026-11-02',
    endDate: '2026-11-03',
    zoneNames: ['Norte 1', 'Norte 2', 'Este 1', 'Este 2', 'Sur 1', 'Sur 2', 'Centro', 'Oeste', 'Fuera de cuadrante', 'Distrito sin asociar'],
    zoneSectionTitle: 'MÓVILES SIN ASIGNAR POR FRECUENCIA',
    shifts: [
      { shift: 'A', totalEvents: 0, assignedResources: 0, unassignedResources: 0 },
      { shift: 'B', totalEvents: 207, assignedResources: 152, unassignedResources: 55 },
      { shift: 'C', totalEvents: 0, assignedResources: 0, unassignedResources: 0 },
      { shift: 'D', totalEvents: 357, assignedResources: 174, unassignedResources: 183 },
      { shift: 'E', totalEvents: 88, assignedResources: 66, unassignedResources: 22 },
      { shift: 'F', totalEvents: 150, assignedResources: 78, unassignedResources: 72 },
    ],
    zoneBreakdown: {
      B: {
        'Norte 1': { totalEvents: 25, assignedResources: 13, unassignedResources: 12 },
        'Norte 2': { totalEvents: 13, assignedResources: 8, unassignedResources: 5 },
        'Este 1': { totalEvents: 47, assignedResources: 37, unassignedResources: 10 },
        'Este 2': { totalEvents: 29, assignedResources: 25, unassignedResources: 4 },
        'Sur 1': { totalEvents: 21, assignedResources: 18, unassignedResources: 3 },
        'Sur 2': { totalEvents: 11, assignedResources: 6, unassignedResources: 5 },
        Centro: { totalEvents: 23, assignedResources: 22, unassignedResources: 1 },
        Oeste: { totalEvents: 27, assignedResources: 19, unassignedResources: 8 },
        'Fuera de cuadrante': { totalEvents: 11, assignedResources: 4, unassignedResources: 7 },
        'Distrito sin asociar': { totalEvents: 0, assignedResources: 0, unassignedResources: 0 },
      },
      D: {
        'Norte 1': { totalEvents: 43, assignedResources: 20, unassignedResources: 23 },
        'Norte 2': { totalEvents: 18, assignedResources: 10, unassignedResources: 8 },
        'Este 1': { totalEvents: 76, assignedResources: 35, unassignedResources: 41 },
        'Este 2': { totalEvents: 44, assignedResources: 19, unassignedResources: 25 },
        'Sur 1': { totalEvents: 38, assignedResources: 17, unassignedResources: 21 },
        'Sur 2': { totalEvents: 25, assignedResources: 15, unassignedResources: 10 },
        Centro: { totalEvents: 45, assignedResources: 26, unassignedResources: 19 },
        Oeste: { totalEvents: 43, assignedResources: 27, unassignedResources: 16 },
        'Fuera de cuadrante': { totalEvents: 25, assignedResources: 5, unassignedResources: 20 },
        'Distrito sin asociar': { totalEvents: 0, assignedResources: 0, unassignedResources: 0 },
      },
      E: {
        'Norte 1': { totalEvents: 7, assignedResources: 3, unassignedResources: 4 },
        'Norte 2': { totalEvents: 3, assignedResources: 1, unassignedResources: 2 },
        'Este 1': { totalEvents: 24, assignedResources: 19, unassignedResources: 5 },
        'Este 2': { totalEvents: 14, assignedResources: 12, unassignedResources: 2 },
        'Sur 1': { totalEvents: 13, assignedResources: 11, unassignedResources: 2 },
        'Sur 2': { totalEvents: 8, assignedResources: 8, unassignedResources: 0 },
        Centro: { totalEvents: 10, assignedResources: 6, unassignedResources: 4 },
        Oeste: { totalEvents: 7, assignedResources: 5, unassignedResources: 2 },
        'Fuera de cuadrante': { totalEvents: 2, assignedResources: 1, unassignedResources: 1 },
        'Distrito sin asociar': { totalEvents: 0, assignedResources: 0, unassignedResources: 0 },
      },
      F: {
        'Norte 1': { totalEvents: 12, assignedResources: 6, unassignedResources: 6 },
        'Norte 2': { totalEvents: 9, assignedResources: 5, unassignedResources: 4 },
        'Este 1': { totalEvents: 33, assignedResources: 13, unassignedResources: 20 },
        'Este 2': { totalEvents: 18, assignedResources: 6, unassignedResources: 12 },
        'Sur 1': { totalEvents: 25, assignedResources: 10, unassignedResources: 15 },
        'Sur 2': { totalEvents: 6, assignedResources: 5, unassignedResources: 1 },
        Centro: { totalEvents: 17, assignedResources: 14, unassignedResources: 3 },
        Oeste: { totalEvents: 19, assignedResources: 17, unassignedResources: 2 },
        'Fuera de cuadrante': { totalEvents: 11, assignedResources: 2, unassignedResources: 9 },
        'Distrito sin asociar': { totalEvents: 0, assignedResources: 0, unassignedResources: 0 },
      },
    },
    zoneBreakdownNote: 'Los eventos sin cuadrícula se contabilizan como fuera de cuadrante.',
  },
  {
    id: '2026-10-25_2026-10-26',
    label: '25/10 – 26/10',
    startDate: '2026-10-25',
    endDate: '2026-10-26',
    shifts: [
      { shift: 'A', totalEvents: 12, assignedResources: 0, unassignedResources: 12 },
      { shift: 'B', totalEvents: 179, assignedResources: 132, unassignedResources: 47 },
      { shift: 'C', totalEvents: 18, assignedResources: 3, unassignedResources: 15 },
      { shift: 'D', totalEvents: 285, assignedResources: 54, unassignedResources: 231 },
      { shift: 'E', totalEvents: 152, assignedResources: 77, unassignedResources: 75 },
      { shift: 'F', totalEvents: 108, assignedResources: 15, unassignedResources: 93 },
    ],
    zoneBreakdown: {
      A: {
        Norte: { totalEvents: 0, assignedResources: 0, unassignedResources: 0 },
        Sur: { totalEvents: 10, assignedResources: 0, unassignedResources: 10 },
        Este: { totalEvents: 0, assignedResources: 0, unassignedResources: 0 },
        'Centro/Oeste': { totalEvents: 1, assignedResources: 0, unassignedResources: 1 },
      },
      B: {
        Norte: { totalEvents: 31, assignedResources: 23, unassignedResources: 8 },
        Sur: { totalEvents: 30, assignedResources: 28, unassignedResources: 2 },
        Este: { totalEvents: 65, assignedResources: 53, unassignedResources: 12 },
        'Centro/Oeste': { totalEvents: 42, assignedResources: 26, unassignedResources: 16 },
      },
      C: {
        Norte: { totalEvents: 6, assignedResources: 0, unassignedResources: 6 },
        Sur: { totalEvents: 11, assignedResources: 3, unassignedResources: 8 },
        Este: { totalEvents: 1, assignedResources: 0, unassignedResources: 1 },
        'Centro/Oeste': { totalEvents: 0, assignedResources: 0, unassignedResources: 0 },
      },
      D: {
        Norte: { totalEvents: 40, assignedResources: 2, unassignedResources: 38 },
        Sur: { totalEvents: 38, assignedResources: 19, unassignedResources: 19 },
        Este: { totalEvents: 114, assignedResources: 26, unassignedResources: 88 },
        'Centro/Oeste': { totalEvents: 79, assignedResources: 7, unassignedResources: 72 },
      },
      E: {
        Norte: { totalEvents: 18, assignedResources: 11, unassignedResources: 7 },
        Sur: { totalEvents: 27, assignedResources: 21, unassignedResources: 6 },
        Este: { totalEvents: 63, assignedResources: 32, unassignedResources: 31 },
        'Centro/Oeste': { totalEvents: 37, assignedResources: 12, unassignedResources: 25 },
      },
      F: {
        Norte: { totalEvents: 19, assignedResources: 4, unassignedResources: 15 },
        Sur: { totalEvents: 14, assignedResources: 0, unassignedResources: 14 },
        Este: { totalEvents: 40, assignedResources: 6, unassignedResources: 34 },
        'Centro/Oeste': { totalEvents: 24, assignedResources: 5, unassignedResources: 19 },
      },
    },
    zoneBreakdownNote: 'El desglose por zona se asocia a cada turno seg\u00fan la n\u00f3mina. Los eventos sin cuadr\u00edcula no se atribuyen a una zona.',
  },
  {
    id: '2026-10-27_2026-10-28',
    label: '27/10 – 28/10',
    startDate: '2026-10-27',
    endDate: '2026-10-28',
    shifts: [
      { shift: 'A', totalEvents: 246, assignedResources: 178, unassignedResources: 68 },
      { shift: 'C', totalEvents: 341, assignedResources: 234, unassignedResources: 107 },
    ],
  },
  {
    id: '2026-10-25_2026-10-28',
    label: '25/10 – 28/10',
    startDate: '2026-10-25',
    endDate: '2026-10-28',
    shifts: [
      { shift: 'E', totalEvents: 281, assignedResources: 162, unassignedResources: 119 },
      { shift: 'F', totalEvents: 179, assignedResources: 69, unassignedResources: 110 },
    ],
  },
]
*/
