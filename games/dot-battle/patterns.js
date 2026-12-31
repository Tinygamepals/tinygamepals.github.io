const pick = (n) => Math.floor(Math.random() * n);
// Keep the perimeter complete so players can subtract missing spots from a rectangle.
function gapLayout(n, limit) {
  const options = [];
  for (let rows = 3; rows <= limit; rows++) {
    for (let cols = 3; cols <= limit; cols++) {
      const missing = rows * cols - n;
      if (missing >= 1 && missing <= Math.min(3, (rows - 2) * (cols - 2))) {
        options.push({ rows, cols, missing });
      }
    }
  }
  if (!options.length) return null;
  const { rows, cols, missing } = options[pick(options.length)];
  const interior = [];
  for (let row = 1; row < rows - 1; row++) {
    for (let col = 1; col < cols - 1; col++) interior.push(row * cols + col);
  }
  const gaps = new Set();
  while (gaps.size < missing) gaps.add(interior.splice(pick(interior.length), 1)[0]);
  return { full: rows, span: cols, rem: 0, vertical: false, gaps };
}

function createLayout(n, max, soloQuestion = 0) {
  const limit = max <= 20 ? 6 : max <= 50 ? 8 : 10;
  const pattern = soloQuestion >= 10 ? pick(3) : -1;
  if (pattern === 0 && n >= 8) {
    const layout = gapLayout(n, limit);
    if (layout) return layout;
  }
  let opts = [];
  for (let cols = 2; cols <= Math.min(limit, n); cols++) {
    let rows = Math.floor(n / cols),
      rem = n % cols;
    // The partial row also takes a slot after rotation.
    if (rows >= 2 && Math.ceil(n / cols) <= limit) opts.push({ rows, cols, rem });
  }
  if (pattern === 1 && soloQuestion >= 15) {
    // Reserve one extra row so alternate columns can start one spot lower.
    const fits = opts.filter(({ rows, cols, rem }) =>
      !rem && rows >= 3 && cols < limit
    );
    if (fits.length) {
      const {rows, cols} = fits[pick(fits.length)];
      return {full: rows, span: cols, rem: 0, vertical: true, stagger: true};
    }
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
  group = false,
) {
  // Stars and circles stay upright; choose the starting direction once per puzzle.
  const alternate = group && cardShape !== "circle" && cardShape !== "star";
  const firstFlipped = alternate ? pick(2) : 0;
  let { vertical, full, span, rem, shortAt, align } = layout;
  let major = full + (rem ? 1 : 0),
    minor = span + (layout.stagger ? 1 : 0);
  let columns = vertical ? major : minor,
    rows = vertical ? minor : major,
    w = columns * 24 + 24,
    h = rows * 24 + 24,
    shape = cardShape,
    color = cardColor,
    s = "";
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
    if (layout.stagger) offset = line % 2;
    for (let j = 0; j < len; j++) {
      if (layout.gaps?.has(line * span + j)) continue;
      let col = vertical ? line : j + offset,
        row = vertical ? j + offset : line,
        fill =
          color === "rainbow" ? palette[(col + row) % palette.length] : color;
      const x = 24 + col * 24, y = 22 + row * 24;
      const icon = symbol(x, y, 9, shape, fill, cardEmoji);
      // Use the final grid dimensions and cell index, including gaps and partial rows.
      const axis = rows >= columns ? col : row;
      const flip = alternate && (axis + firstFlipped) % 2 === 1;
      if (!flip) {
        s += icon;
        continue;
      }
      // Optical centers calibrated against the approved iPhone preview; shift
      // only inverted shapes in board coordinates, not along their rotated axes.
      const cupcake = shape === "emoji" && cardEmoji === "🧁";
      const gridPivot = shape === "heart" || cupcake;
      const dy = shape === "heart" ? -1 : cupcake ? 2 :
        shape === "emoji" && ["🐥", "👻"].includes(cardEmoji) ? 1 : 0;
      const rotation = gridPivot
        ? `transform="rotate(180 ${x} ${y})"`
        : 'transform="rotate(180)" style="transform-box: fill-box; transform-origin: center center"';
      const rotated = `<g ${rotation}>${icon}</g>`;
      s += dy ? `<g transform="translate(0 ${dy})">${rotated}</g>` : rotated;
    }
  }
  target.innerHTML = `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${number} organized shapes to count">${s}</svg>`;
}
