import { jsPDF } from 'jspdf'

const TURN_COLORS = { A: '#7030A0', B: '#274E13', C: '#FF0000', D: '#1155CC', E: '#00FFFF', F: '#FF00FF' }
const format = new Intl.NumberFormat('es-AR')
const percentFormat = new Intl.NumberFormat('es-AR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })

const hexToRgb = (hex) => {
  const value = hex.replace('#', '')
  return [Number.parseInt(value.slice(0, 2), 16), Number.parseInt(value.slice(2, 4), 16), Number.parseInt(value.slice(4, 6), 16)]
}

const formatDate = (date) => {
  const [year, month, day] = date.split('-')
  return `${day}/${month}/${year}`
}

export const calculateCompliance = ({ totalEvents, correctlyAssignedResources = 0 }) => totalEvents ? correctlyAssignedResources / totalEvents * 100 : 0

export const formatReportPeriod = ({ startDate, endDate }) => {
  if (startDate === endDate) return formatDate(startDate)
  const start = Date.parse(`${startDate}T00:00:00Z`)
  const end = Date.parse(`${endDate}T00:00:00Z`)
  const daysBetween = Math.round((end - start) / 86_400_000)
  const separator = daysBetween === 1 ? 'y' : 'al'
  return `${formatDate(startDate)} ${separator} ${formatDate(endDate)}`
}

const drawCard = (pdf, { x, y, label, value, color, width = 44, height = 38, compact = false }) => {
  pdf.setFillColor(250, 252, 253); pdf.roundedRect(x, y, width, height, 3, 3, 'F')
  pdf.setDrawColor(222, 231, 237); pdf.setLineWidth(.35); pdf.roundedRect(x, y, width, height, 3, 3, 'S')
  pdf.setFillColor(...color); pdf.roundedRect(x, y, width, 3.5, 2.7, 2.7, 'F')
  if (compact) pdf.setTextColor(35, 49, 64); else pdf.setTextColor(91, 112, 130)
  pdf.setFontSize(7); pdf.setFont('helvetica', 'bold')
  pdf.text(pdf.splitTextToSize(label, width - 8), x + 4, y + (compact ? 7 : 9))
  pdf.setTextColor(29, 51, 73); pdf.setFontSize(compact ? 11 : 15); pdf.setFont('helvetica', 'bold')
  pdf.text(value, x + 4, y + height - (compact ? 3 : 6))
}

const drawZoneCard = (pdf, { x, y, width, height = 31, label, value, color, compact = false }) => {
  pdf.setFillColor(250, 252, 253); pdf.roundedRect(x, y, width, height, 3, 3, 'F')
  pdf.setDrawColor(222, 231, 237); pdf.setLineWidth(.35); pdf.roundedRect(x, y, width, height, 3, 3, 'S')
  pdf.setFillColor(...color); pdf.roundedRect(x, y, width, 3.5, 2.7, 2.7, 'F')
  if (compact) pdf.setTextColor(35, 49, 64); else pdf.setTextColor(91, 112, 130)
  pdf.setFontSize(compact ? 8 : 5.8); pdf.setFont('helvetica', 'bold')
  pdf.text(pdf.splitTextToSize(label.toUpperCase(), width - 10), x + 5, y + (compact ? 7 : 10))
  pdf.setTextColor(29, 51, 73); pdf.setFontSize(compact ? 10 : 16); pdf.setFont('helvetica', 'bold')
  pdf.text(value, x + 5, y + height - (compact ? 2.5 : 5))
}

export function downloadTwoDayResourcePdf(period, data, zone = '', operatorName = '', periodOverride = null) {
  const pdf = new jsPDF({ unit: 'mm', format: 'a4' })
  const pdfPeriod = periodOverride ?? period.pdfPeriodByShift?.[data.shift] ?? period
  const color = hexToRgb(TURN_COLORS[data.shift])
  const compliance = calculateCompliance(data)
  const incorrectPercentage = data.totalEvents ? data.incorrectlyAssignedResources / data.totalEvents * 100 : 0
  const unassignedPercentage = data.totalEvents ? data.unassignedResources / data.totalEvents * 100 : 0
  const detailed = period.id === '2026-12-20_2026-12-21' && data.shift === 'B' && !zone && !operatorName

  pdf.setFillColor(...color); pdf.rect(0, 0, 210, 32, 'F')
  pdf.setTextColor(255, 255, 255); pdf.setFontSize(19); pdf.setFont('helvetica', 'bold'); pdf.text('INFORME', 14, 14)
  pdf.setFontSize(9); pdf.setFont('helvetica', 'bold'); pdf.text(`Turno ${data.shift} · Recurso asignado`, 14, 22)
  if (operatorName) { pdf.setTextColor(255, 255, 255); pdf.setFontSize(8); pdf.setFont('helvetica', 'normal'); pdf.text(`Operador: ${operatorName}`, 14, 28) }
  if (zone) { pdf.setTextColor(255, 255, 255); pdf.setFontSize(8); pdf.setFont('helvetica', 'normal'); pdf.text(`Zona ${zone}`, 14, 28) }
  pdf.setTextColor(35, 49, 64); pdf.setFontSize(10); pdf.setFont('helvetica', 'bold')
  pdf.text(`Período: ${formatReportPeriod(pdfPeriod)}`, 14, 45)
  pdf.setDrawColor(...color); pdf.setLineWidth(.7); pdf.line(14, 51, 196, 51)
  pdf.setFontSize(12); pdf.text('ASIGNACIÓN DE RECURSOS', 14, 64)

  const cards = [
    { label: 'TOTAL DE EVENTOS', value: format.format(data.totalEvents), x: 14, y: 72 },
    { label: 'ASIGNADOS CORRECTAMENTE', value: format.format(data.correctlyAssignedResources), x: 60, y: 72 },
    { label: 'ASIGNADOS INCORRECTAMENTE', value: format.format(data.incorrectlyAssignedResources), x: 106, y: 72 },
    { label: 'MÓVILES SIN ASIGNAR', value: format.format(data.unassignedResources), x: 152, y: 72 },
    { label: '% ASIGNACIÓN CORRECTA', value: `${percentFormat.format(compliance)}%`, x: 37, y: 116 },
    { label: '% ASIGNACIÓN INCORRECTA', value: `${percentFormat.format(incorrectPercentage)}%`, x: 83, y: 116 },
    { label: '% SIN ASIGNAR', value: `${percentFormat.format(unassignedPercentage)}%`, x: 129, y: 116 },
  ]
  cards.forEach((card) => drawCard(pdf, detailed
    ? { ...card, y: card.y === 72 ? 68 : 93, height: 22, color, compact: true }
    : { ...card, color }))

  const zoneBreakdown = !zone && !operatorName ? period.zoneBreakdown?.[data.shift] : null
  let observationY = 169
  if (zoneBreakdown) {
    const zones = period.zoneNames ?? ['Norte', 'Sur', 'Este', 'Centro/Oeste']
    const zoneCards = zones
      .map((item) => ({ label: item, value: zoneBreakdown[item]?.unassignedResources ?? 0 }))
      .filter((item) => item.label !== 'Distrito sin asociar' || item.value > 0)

    pdf.setTextColor(35, 49, 64); pdf.setFontSize(11); pdf.setFont('helvetica', 'bold')
    pdf.text(period.zoneSectionTitle ?? 'M\u00d3VILES SIN ASIGNAR POR CUADRANTE', 14, detailed ? 124 : 165)
    const compactLayout = zoneCards.length > 5
    const positions = compactLayout
      ? zoneCards.map((_, index) => ({ x: 14 + (index % 4) * 47.33, y: detailed ? 128 + Math.floor(index / 4) * 20 : 173 + Math.floor(index / 4) * 31 }))
      : [{ x: 14, y: 173 }, { x: 77, y: 173 }, { x: 140, y: 173 }, { x: 45.5, y: 212 }, { x: 108.5, y: 212 }]
    zoneCards.forEach((item, index) => drawZoneCard(pdf, {
      ...positions[index],
      width: compactLayout ? 40 : 56,
      height: detailed ? 17 : compactLayout ? 25 : 31,
      label: item.label,
      value: format.format(item.value),
      color,
      compact: detailed,
    }))
    observationY = detailed ? 245 : compactLayout ? 244 : 253
  }

  if (detailed) {
    const entries = [
      ['152379', 'Operador Juan Esquivel marcó el arribo 54 minutos tarde.'],
      ['152393', 'Móvil demoró 52 minutos en arribar: estaba en otra comisión.'],
      ['152371', 'Móvil demoró 45 minutos en arribar: estaba en otra comisión.'],
      ['152395', 'Móvil demoró 40 minutos en arribar: estaba en otra comisión.'],
      ['152364', 'La jefa de compañía de Quebrada 10, María Belén Mercado, asignó el móvil 37 minutos tarde.'],
      ['152380', 'Móvil demoró 37 minutos en arribar.'],
    ]
    pdf.setTextColor(35, 49, 64); pdf.setFont('helvetica', 'bold'); pdf.setFontSize(9)
    pdf.text('DETALLE DE SUCESOS · 20/12/2026', 14, 171)
    pdf.setFontSize(9.5)
    pdf.text('151801', 14, 176); pdf.text('151851', 14, 181)
    pdf.setFont('helvetica', 'normal')
    pdf.text('Móvil demoró 1:15:00 en arribar: estaba en otra comisión.', 29, 176)
    pdf.text('Móvil demoró 0:32:00 en arribar: estaba en otra comisión.', 29, 181)
    pdf.setFont('helvetica', 'bold'); pdf.setFontSize(9)
    pdf.text('DETALLE DE SUCESOS · 21/12/2026', 14, 188)
    pdf.setFont('helvetica', 'normal'); pdf.setFontSize(9.5)
    let y = 193
    for (const [id, description] of entries) {
      pdf.setFont('helvetica', 'bold'); pdf.text(id, 14, y)
      pdf.setFont('helvetica', 'normal'); pdf.text(description, 29, y)
      y += 4.8
    }
    pdf.setFont('helvetica', 'bold'); pdf.setFontSize(9)
    pdf.text('PROMEDIO DE TIEMPOS · 20/12 Y 21/12', 14, 225)
    pdf.setFont('helvetica', 'normal'); pdf.setFontSize(9)
    pdf.text('Creación - derivación: 00:01:10     Derivación - despacho: 00:00:44     Despacho - asignación: 00:01:20', 14, 231)
  }

  pdf.setTextColor(35, 49, 64); pdf.setFontSize(9); pdf.setFont('helvetica', 'bold')
  pdf.text('OBSERVACIONES', 14, observationY)
  pdf.setTextColor(91, 112, 130); pdf.setFontSize(10); pdf.setFont('helvetica', 'normal')
  const observation = 'Las fallas detectadas en la asignación incorrecta de móviles no responden a una única causa. Un porcentaje de las mismas se origina en falencias propias del móvil, mientras que el porcentaje restante corresponde a falencias del radio operador al momento de efectuar la asignación del móvil. Asimismo, se informa que las cartas trabajadas fuera del cuadrante no se contabilizarán dentro del total de eventos.'
  pdf.text(pdf.splitTextToSize(observation, 180), 14, observationY + 8)

  pdf.setTextColor(110, 128, 144); pdf.setFontSize(8); pdf.setFont('helvetica', 'normal')
  pdf.text(`Informe de recursos · Turno ${data.shift}`, 14, 289)
  pdf.text('Página 1 de 1', 176, 289)
  const zoneFileName = zone ? `-zona-${zone.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-')}` : ''
  const subjectFileName = operatorName ? `operador-${operatorName.replace(/[^a-z0-9]+/gi, '-')}` : `turno-${data.shift.toLowerCase()}`
  pdf.save(`informe-recursos-${subjectFileName}${zoneFileName}-${pdfPeriod.startDate}_${pdfPeriod.endDate}.pdf`)
}
