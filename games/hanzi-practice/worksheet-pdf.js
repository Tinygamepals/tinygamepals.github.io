export async function makeWorksheetPdf(worksheets) {
  const { jsPDF } = await import('https://esm.sh/jspdf@3.0.3');
  const pdf = new jsPDF({ format: 'a4', unit: 'mm', compress: true });
  const canvas = document.createElement('canvas');
  const scale = 6;
  canvas.width = 210 * scale;
  canvas.height = 297 * scale;
  const context = canvas.getContext('2d', { alpha: false });
  context.scale(scale, scale);
  const cellSize = 18.5;
  let y = 8;

  function clearPage() {
    context.fillStyle = 'white';
    context.fillRect(0, 0, 210, 297);
    context.fillStyle = 'black';
    y = 8;
  }

  function savePage() {
    pdf.addImage(canvas.toDataURL('image/jpeg', 0.94), 'JPEG', 0, 0, 210, 297);
  }

  function drawBox(box, x, top) {
    const svg = box.querySelector('svg');
    context.save();
    context.translate(x, top);
    context.scale(cellSize / 100, cellSize / 100);
    context.lineWidth = 1;
    context.strokeStyle = '#69727b';
    context.strokeRect(.5, .5, 99, 99);
    context.strokeStyle = '#aeb6be';
    context.setLineDash([3, 3]);
    context.stroke(new Path2D('M50 1V99 M1 50H99'));
    const label = svg.querySelector('text');
    if (label) {
      context.fillStyle = '#b2b2b2';
      context.font = '72px sans-serif';
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.fillText(label.textContent, 50, 50);
    }
    context.translate(8, 85);
    context.scale(.082, -.082);
    for (const path of svg.querySelectorAll('g path')) {
      context.fillStyle = path.classList.contains('previous') ? '#ccc' : '#b2b2b2';
      context.fill(new Path2D(path.getAttribute('d')));
    }
    context.restore();
    const step = box.querySelector('.step');
    if (step) {
      context.save();
      context.textAlign = 'center';
      context.font = '3px sans-serif';
      context.fillText(step.textContent, x + cellSize / 2, top + cellSize + 3);
      context.restore();
    }
  }

  clearPage();
  for (const row of worksheets.querySelectorAll('.character-practice, .word-practice')) {
    if (getComputedStyle(row).display === 'none') continue;
    const boxes = Array.from(row.querySelectorAll('.example'))
      .filter(box => getComputedStyle(box.parentElement).display !== 'none');
    if (!boxes.length) continue;
    const label = row.querySelector('.row-label').textContent;
    context.font = '3.2px sans-serif';
    const labelLines = [];
    let line = '';
    for (const character of label) {
      if (context.measureText(line + character).width > 198) {
        labelLines.push(line);
        line = '';
      }
      line += character;
    }
    labelLines.push(line);
    const height = labelLines.length * 4 + 1 + Math.ceil(boxes.length / 10) * 23;
    if (y + height > 289 && y > 8) {
      savePage();
      pdf.addPage();
      clearPage();
    }
    for (const text of labelLines) {
      context.fillText(text, 6, y + 3);
      y += 4;
    }
    boxes.forEach((box, index) => {
      drawBox(box, 6 + (index % 10) * (cellSize + 1), y + Math.floor(index / 10) * 23 + 1);
    });
    y += 1 + Math.ceil(boxes.length / 10) * 23;
  }
  savePage();
  return pdf.output('blob');
}
