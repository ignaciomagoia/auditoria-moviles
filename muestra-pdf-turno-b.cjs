const { jsPDF } = require('jspdf')
const pdf = new jsPDF()
const green = [39, 78, 19]
const dark = [26, 49, 68]
const muted = [68, 91, 108]
const line = (text, x, y, size = 9, bold = false, color = dark) => {
  pdf.setTextColor(...color); pdf.setFont('helvetica', bold ? 'bold' : 'normal'); pdf.setFontSize(size); pdf.text(text, x, y)
}
const box = (x, y, w, h, fill = [246, 249, 250]) => { pdf.setFillColor(...fill); pdf.roundedRect(x, y, w, h, 2, 2, 'F') }
pdf.setFillColor(...green); pdf.rect(0, 0, 210, 25, 'F')
line('INFORME DE RECURSOS', 14, 11, 16, true, [255, 255, 255])
line('Turno B · Resumen operativo', 14, 19, 9, true, [255, 255, 255])
line('Período: 20/12/2026 y 21/12/2026', 14, 34, 10, true)
box(14, 40, 182, 24)
pdf.setFillColor(...green); pdf.rect(14, 40, 182, 1.3, 'F')
for (const [i, label, value] of [[0, 'EVENTOS', '229'], [1, 'CORRECTOS', '218'], [2, 'INCORRECTOS', '10'], [3, 'SIN ASIGNAR', '1']]) {
  const x = 19 + i * 45
  line(label, x, 48, 7.5, true, muted); line(value, x, 59, 17, true)
  if (i) { pdf.setDrawColor(216, 225, 230); pdf.line(x - 4, 45, x - 4, 60) }
}
for (const [x, text] of [[14, '95,2 %  Correcta'], [76, '4,4 %  Incorrecta'], [138, '0,4 %  Sin asignar']]) {
  box(x, 68, 58, 9, [235, 243, 235]); line(text, x + 4, 74, 9, true, green)
}
line('MÓVILES SIN ASIGNAR POR FRECUENCIA', 14, 86, 10, true)
box(14, 90, 182, 20)
const frequencies = [['Norte 1', 1], ['Norte 2', 0], ['Este 1', 0], ['Este 2', 0], ['Sur 1', 0], ['Sur 2', 0], ['Centro', 0], ['Oeste', 0]]
frequencies.forEach(([label, value], i) => line(`${label}: ${value}`, 19 + (i % 4) * 45, 97 + Math.floor(i / 4) * 8, 9, true))
line('DETALLE DE SUCESOS', 14, 119, 10, true)
const blocks = [
  { y: 123, h: 23, title: '20 DE DICIEMBRE', rows: [['151801', 'Móvil demoró 1 h 15 min en arribar: estaba en otra comisión.'], ['151851', 'Móvil demoró 32 min en arribar: estaba en otra comisión.']] },
  { y: 149, h: 41, title: '21 DE DICIEMBRE', rows: [['152379', 'Operador Juan Esquivel marcó el arribo 54 minutos tarde.'], ['152393', 'Móvil demoró 52 minutos en arribar: estaba en otra comisión.'], ['152371', 'Móvil demoró 45 minutos en arribar: estaba en otra comisión.'], ['152395', 'Móvil demoró 40 minutos en arribar: estaba en otra comisión.'], ['152364', 'María Belén Mercado asignó el móvil 37 minutos tarde.'], ['152380', 'Móvil demoró 37 minutos en arribar.']] },
]
for (const block of blocks) {
  box(14, block.y, 182, block.h)
  line(block.title, 18, block.y + 6, 8, true, green)
  block.rows.forEach(([id, detail], i) => { const y = block.y + 12 + i * 5; line(id, 18, y, 8.5, true, green); line(detail, 36, y, 8.5) })
}
line('TIEMPOS PROMEDIO', 14, 199, 10, true)
box(14, 203, 182, 15, [235, 243, 235])
for (const [x, title, value] of [[18, 'Creación – derivación', '00:01:10'], [79, 'Derivación – despacho', '00:00:44'], [140, 'Despacho – asignación', '00:01:20']]) { line(title, x, 209, 7.5, true, green); line(value, x, 215, 10, true) }
line('OBSERVACIONES', 14, 228, 10, true)
box(14, 232, 182, 30)
pdf.setFillColor(...green); pdf.rect(14, 232, 1.2, 30, 'F')
pdf.setFont('helvetica', 'normal'); pdf.setFontSize(9); pdf.setTextColor(...muted)
const observation = 'Las fallas detectadas en la asignación incorrecta de móviles no responden a una única causa. Un porcentaje de las mismas se origina en falencias propias del móvil, mientras que el porcentaje restante corresponde a falencias del radio operador al momento de efectuar la asignación del móvil. Asimismo, se informa que las cartas trabajadas fuera del cuadrante no se contabilizarán dentro del total de eventos.'
pdf.text(pdf.splitTextToSize(observation, 170), 19, 239)
line('Vista de muestra · Turno B', 14, 285, 8, false, muted)
line('Página 1 de 1', 177, 285, 8, false, muted)
pdf.save('muestra-informe-turno-b.pdf')
