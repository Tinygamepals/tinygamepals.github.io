const pick = (n) => Math.floor(Math.random() * n);
function createLayout(n, max) {
  const limit = max <= 20 ? 6 : max <= 50 ? 8 : 10;
  let opts = [];
  for (let cols = 2; cols <= Math.min(limit, n); cols++) {
    let rows = Math.floor(n / cols),
      rem = n % cols;
    // The partial row also takes a slot after rotation.
    if (rows >= 2 && Math.ceil(n / cols) <= limit) opts.push({ rows, cols, rem });
  }
  let base = opts.length
    ? opts[pick(opts.length)]
    : { rows: 1, cols: n, rem: 0 };
  let vertical = pick(2) === 0;
  let full = base.rows,
    span = base.cols,
    rem = base.rem;
  let shortAt = rem ? pick(full + 1) : 0;
  let align = pick(3);
  return { vertical, full, span, rem, shortAt, align };
}
function symbol(x, y, r, shape, fill, cardEmoji) {
  if (shape === "emoji")
    return `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-size="19">${cardEmoji}</text>`;
  if (shape === "circle")
    return `<circle cx="${x}" cy="${y}" r="${r * 0.7}" fill="${fill}"/>`;
  if (shape === "star") {
    let pts = [];
    for (let j = 0; j < 10; j++) {
      let a = -Math.PI / 2 + (j * Math.PI) / 5,
        rr = j % 2 ? r * 0.42 : r;
      pts.push(`${x + rr * Math.cos(a)},${y + rr * Math.sin(a)}`);
    }
    return `<polygon points="${pts.join(" ")}" fill="${fill}"/>`;
  }
  return `<path d="M ${x} ${y + r * 0.75} C ${x - r * 1.7} ${y - r * 0.25}, ${x - r * 0.65} ${y - r * 1.3}, ${x} ${y - r * 0.45} C ${x + r * 0.65} ${y - r * 1.3}, ${x + r * 1.7} ${y - r * 0.25}, ${x} ${y + r * 0.75} Z" fill="${fill}"/>`;
}
function drawShapes(
  target,
  layout,
  number,
  cardShape,
  cardColor,
  cardEmoji,
  palette,
) {
  let { vertical, full, span, rem, shortAt, align } = layout;
  let major = full + (rem ? 1 : 0),
    minor = span;
  let columns = vertical ? major : minor,
    rows = vertical ? minor : major,
    w = columns * 24 + 24,
    h = rows * 24 + 24,
    shape = cardShape,
    color = cardColor,
    s = "",
    index = 0;
  for (let line = 0; line < major; line++) {
    let short = rem && line === shortAt,
      len = short ? rem : span,
      offset = short
        ? align === 0
          ? 0
          : align === 1
            ? Math.floor((span - rem) / 2)
            : span - rem
        : 0;
    for (let j = 0; j < len; j++) {
      let col = vertical ? line : j + offset,
        row = vertical ? j + offset : line,
        fill =
          color === "rainbow" ? palette[(col + row) % palette.length] : color;
      s += symbol(24 + col * 24, 22 + row * 24, 9, shape, fill, cardEmoji);
      index++;
    }
  }
  target.innerHTML = `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${number} organized shapes to count">${s}</svg>`;
}
