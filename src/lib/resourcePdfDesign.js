import { jsPDF } from 'jspdf'
import { formatReportPeriod } from './twoDayResourceReport.js'

const colors = { A: '#7030A0', B: '#274E13', C: '#FF0000', D: '#1155CC', E: '#00FFFF', F: '#FF00FF' }
const dark = [26, 49, 68], muted = [68, 91, 108]
const number = new Intl.NumberFormat('es-AR')
const percent = new Intl.NumberFormat('es-AR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
const timeLabel = (seconds) => {
  const whole = Math.round(seconds)
  const formatted = [Math.floor(whole / 3600), Math.floor(whole / 60) % 60, whole % 60].map((n) => String(n).padStart(2, '0')).join(':')
  return formatted
}
const details = {
  '2026-12-28_2026-12-29': {
    A: {
      days: [{ title: '29 DE DICIEMBRE', rows: [
        ['156514', 'Operadora Morena Quintero registró el arribo del móvil con 41 minutos de demora.'],
        ['156519', 'Operadora Morena Quintero registró el arribo del móvil con 31 minutos de demora.'],
      ] }],
      averageSeconds: [98, 48, 89.5],
    },
    C: {
      days: [{ title: '28 DE DICIEMBRE', rows: [
        ['156268', 'Operadora Morena Toledo registró el arribo del móvil con 41 minutos de demora.'],
      ] }],
      averageSeconds: [67, 77, 209.5],
    },
    E: { days: [], averageSeconds: [90.5, 79.5, 170] },
  },
  '2026-12-26_2026-12-27': {
    B: { days: [], averageSeconds: [77, 45, 76] },
    F: { days: [], averageSeconds: [88.5, 77.5, 124.5] },
    D: {
      days: [
        { title: '26 DE DICIEMBRE', rows: [
          ['155165', 'Operador Maico Ocaña registró el arribo del móvil con 48 minutos de demora.'],
          ['155175', 'Operador Maico Ocaña registró el arribo del móvil con 38 minutos de demora.'],
        ] },
        { title: '27 DE DICIEMBRE', rows: [
          ['155786', 'Operador Franco Centeno registró el arribo del móvil con 1 h 30 min de demora.'],
          ['155838', 'Operador Franco Centeno registró el arribo del móvil con 42 minutos de demora.'],
          ['155808', 'Operador Franco Centeno registró el arribo del móvil con 35 minutos de demora.'],
          ['155863', 'Operador Franco Centeno registró el arribo del móvil con 35 minutos de demora.'],
          ['155771', 'Operador Ignacio Marino registró el arribo del móvil con 31 minutos de demora.'],
        ] },
      ],
      averageSeconds: [59, 89.5, 67.5],
    },
  },
  '2026-12-20_2026-12-21': { B: {
    days: [
      { title: '21 DE DICIEMBRE', rows: [['152379', 'Operador Juan Esquivel marcó el arribo 54 minutos tarde.']] },
    ],
    averageSeconds: [70, 44, 80],
  } },
}
const observation = 'Las fallas detectadas en la asignación incorrecta de móviles no responden a una única causa. Un porcentaje de las mismas se origina en falencias propias del móvil, mientras que el porcentaje restante corresponde a falencias del radio operador al momento de efectuar la asignación del móvil. Asimismo, se informa que las cartas trabajadas fuera del cuadrante no se contabilizarán dentro del total de eventos.'

export function downloadResourcePdf(period, data, zone = '', operatorName = '', periodOverride = null) {
  const pdf = new jsPDF({ unit: 'mm', format: 'a4' })
  const pdfPeriod = periodOverride ?? period.pdfPeriodByShift?.[data.shift] ?? period
  const color = [1, 3, 5].map((i) => Number.parseInt(colors[data.shift].slice(i, i + 2), 16))
  const accent = ['C', 'E', 'F'].includes(data.shift) ? dark : color
  const headerInk = ['E', 'F'].includes(data.shift) ? dark : [255, 255, 255]
  const detail = !zone && !operatorName ? details[period.id]?.[data.shift] : null
  const line = (text, x, y, size = 9, bold = false, ink = dark) => { pdf.setTextColor(...ink); pdf.setFont('helvetica', bold ? 'bold' : 'normal'); pdf.setFontSize(size); pdf.text(text, x, y) }
  const box = (x, y, w, h, fill = [246, 249, 250]) => { pdf.setFillColor(...fill); pdf.roundedRect(x, y, w, h, 2, 2, 'F') }
  pdf.setFillColor(...color); pdf.rect(0, 0, 210, 25, 'F')
  line('INFORME DE RECURSOS', 14, 11, 16, true, headerInk)
  const subject = operatorName ? `Turno ${data.shift} · Operador: ${operatorName}` : zone ? `Turno ${data.shift} · Zona ${zone}` : `Turno ${data.shift} · Resumen operativo`
  line(subject, 14, 19, 9, true, headerInk)
  line(`Período: ${formatReportPeriod(pdfPeriod)}`, 14, 34, 10, true)
  box(14, 40, 182, 24); pdf.setFillColor(...color); pdf.rect(14, 40, 182, 1.3, 'F')
  ;[['EVENTOS', data.totalEvents], ['CORRECTOS', data.correctlyAssignedResources], ['INCORRECTOS', data.incorrectlyAssignedResources], ['SIN ASIGNAR', data.unassignedResources]].forEach(([label, value], i) => {
    const x = 19 + i * 45
    line(label, x, 48, 7.5, true, muted); line(number.format(value), x, 59, 17, true)
    if (i) { pdf.setDrawColor(216, 225, 230); pdf.line(x - 4, 45, x - 4, 60) }
  })
  const pct = (n) => `${percent.format(data.totalEvents ? n / data.totalEvents * 100 : 0)} %`
  ;[[14, `${pct(data.correctlyAssignedResources)}  Correcta`], [76, `${pct(data.incorrectlyAssignedResources)}  Incorrecta`], [138, `${pct(data.unassignedResources)}  Sin asignar`]].forEach(([x, text]) => { box(x, 68, 58, 9, [235, 243, 245]); line(text, x + 4, 74, 9, true, accent) })
  let y = 86
  const breakdown = !zone && !operatorName ? period.zoneBreakdown?.[data.shift] : null
  if (breakdown) {
    line(period.zoneSectionTitle ?? 'MÓVILES SIN ASIGNAR POR FRECUENCIA', 14, y, 10, true)
    const names = (period.zoneNames ?? ['Norte', 'Sur', 'Este', 'Centro/Oeste']).filter((name) => name !== 'Distrito sin asociar' || (breakdown[name]?.unassignedResources ?? 0) > 0)
    const rows = Math.ceil(names.length / 4)
    box(14, y + 4, 182, 4 + rows * 8)
    names.forEach((name, i) => {
      const x = 19 + (i % 4) * 45, baseline = y + 11 + Math.floor(i / 4) * 8
      line(`${name}:`, x, baseline, 9, true, muted)
      const numberX = x + pdf.getTextWidth(`${name}:`) + 2
      line(number.format(breakdown[name]?.unassignedResources ?? 0), numberX, baseline, 10, true, accent)
    })
    y += 13 + rows * 8
  }
  if (detail) {
    if (detail.days.length) { line('DETALLE DE SUCESOS', 14, y, 10, true); y += 4 }
    for (const day of detail.days) {
      const height = 13 + day.rows.length * 5
      box(14, y, 182, height); line(day.title, 18, y + 6, 8, true, accent)
      day.rows.forEach(([id, description], i) => { const baseline = y + 12 + i * 5; line(id, 18, baseline, 8.5, true, accent); line(description, 36, baseline, 8.5) })
      y += height + 3
    }
    line('TIEMPOS PROMEDIO', 14, y + 3, 10, true); y += 7
    box(14, y, 182, 22, [235, 243, 245])
    const total = detail.averageSeconds.reduce((sum, seconds) => sum + Math.round(seconds), 0)
    const labels = ['Creación – derivación', 'Derivación – despacho', 'Despacho – asignación']
    detail.averageSeconds.forEach((seconds, i) => { const x = 18 + i * 45; line(labels[i], x, y + 7, 6.8, true, accent); line(timeLabel(seconds), x, y + 16, 10, true) })
    line('TOTAL', 153, y + 7, 7, true, accent); line(timeLabel(total), 153, y + 16, 10, true)
    const meetsLimit = detail.averageSeconds.reduce((sum, seconds) => sum + seconds, 0) <= 210
    pdf.setDrawColor(...(meetsLimit ? [24, 120, 62] : [190, 41, 41])); pdf.setLineWidth(0.8)
    if (meetsLimit) { pdf.line(181, y + 13, 183, y + 15); pdf.line(183, y + 15, 187, y + 10) }
    else { pdf.line(181, y + 10, 186, y + 15); pdf.line(186, y + 10, 181, y + 15) }
    const message = meetsLimit
      ? 'Se cumple el objetivo operativo, manteniéndose dentro de los parámetros establecidos, sin superar el límite de 3 min 30 seg'
      : 'No se cumple el objetivo operativo, superando los parámetros establecidos y el límite de 3 min 30 seg'
    line(message, 14, y + 28, 8.5, true, meetsLimit ? [24, 120, 62] : [190, 41, 41])
    y += 35
  }
  line('OBSERVACIONES', 14, y + 3, 10, true); y += 7
  box(14, y, 182, 30); pdf.setFillColor(...color); pdf.rect(14, y, 1.2, 30, 'F')
  pdf.setFont('helvetica', 'normal'); pdf.setFontSize(9); pdf.setTextColor(...muted); pdf.text(pdf.splitTextToSize(observation, 170), 19, y + 7)
  line(`Informe de recursos · Turno ${data.shift}`, 14, 285, 8, false, muted); line('Página 1 de 1', 177, 285, 8, false, muted)
  const zoneFileName = zone ? `-zona-${zone.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-')}` : ''
  const subjectFileName = operatorName ? `operador-${operatorName.replace(/[^a-z0-9]+/gi, '-')}` : `turno-${data.shift.toLowerCase()}`
  pdf.save(`informe-recursos-${subjectFileName}${zoneFileName}-${pdfPeriod.startDate}_${pdfPeriod.endDate}.pdf`)
}
