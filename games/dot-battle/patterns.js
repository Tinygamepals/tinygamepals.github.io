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

// Build sparse layouts on the existing grid so spacing and icon alignment stay unchanged.
function structuredLayout(n, limit, kind) {
  const options = [];
  function add(rows, cols, occupied) {
    const gaps = new Set();
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        if (!occupied(row, col)) gaps.add(row * cols + col);
      }
    }
    if (rows * cols - gaps.size === n) options.push({ rows, cols, gaps });
  }
  for (let rows = 3; rows <= limit; rows++) {
    for (let cols = 3; cols <= limit; cols++) {
      if (kind === "I") {
        // The full outer lines extend exactly one cell past the middle grid on each side.
        if (2 * cols + (rows - 2) * (cols - 2) === n) {
          add(rows, cols, (row, col) => row === 0 || row === rows - 1 ||
            (col > 0 && col < cols - 1));
        }
      } else if (kind === "alternating") {
        for (let short = 1; short < cols; short++) {
          for (let start = 0; start < 2; start++) {
            const longRows = Math.floor((rows + 1 - start) / 2);
            if (longRows * cols + (rows - longRows) * short !== n) continue;
            const offset = Math.floor((cols - short) / 2);
            add(rows, cols, (row, col) => row % 2 === start ||
              (col >= offset && col < offset + short));
          }
        }
      } else if (rows === cols && kind === "Z" && n === 3 * rows - 2) {
        // A Z has only two opposite full edges, joined by one diagonal.
        add(rows, cols, (row, col) =>
          row === 0 || row === rows - 1 || col === cols - 1 - row);
      }
    }
  }
  if (!options.length) return null;
  const { rows, cols, gaps } = options[pick(options.length)];
  const reverseRows = pick(2), reverseCols = pick(2);
  const orientedGaps = new Set();
  for (const cell of gaps) {
    const row = Math.floor(cell / cols), col = cell % cols;
    orientedGaps.add((reverseRows ? rows - 1 - row : row) * cols +
      (reverseCols ? cols - 1 - col : col));
  }
  return { full: rows, span: cols, rem: 0, vertical: pick(2) === 0, gaps: orientedGaps };
}

function createLayout(n, max, soloQuestion = 0) {
  const limit = max <= 20 ? 6 : max <= 50 ? 8 : 10;
  const pattern = soloQuestion >= 10 && soloQuestion < 25 ? pick(3) : -1;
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
  function staggerLayout() {
    // Reserve one extra row so alternate columns can start one spot lower.
    const fits = opts.filter(({ rows, cols, rem }) =>
      !rem && rows >= 3 && cols < limit
    );
    if (!fits.length) return null;
    const {rows, cols} = fits[pick(fits.length)];
    return {full: rows, span: cols, rem: 0, vertical: true, stagger: true};
  }
  function scatteredLayout() {
    // Only one line is incomplete, with at least two separated occupied cells.
    const fits = opts.filter(({ rem }) => rem >= 2);
    if (!fits.length) return null;
    const { rows, cols, rem } = fits[pick(fits.length)];
    const shortAt = pick(rows + 1);
    const available = Array.from({ length: cols }, (_, col) => col);
    const occupied = Array.from({ length: rem }, () =>
      available.splice(pick(available.length), 1)[0]).sort((a, b) => a - b);
    // If random selection formed a contiguous run, move one endpoint outwards.
    // This guarantees a real interior gap without rejection sampling.
    if (occupied[rem - 1] - occupied[0] === rem - 1) {
      if (occupied[rem - 1] < cols - 1) occupied[rem - 1]++;
      else occupied[0]--;
    }
    const gaps = new Set();
    for (let col = 0; col < cols; col++) {
      if (!occupied.includes(col)) gaps.add(shortAt * cols + col);
    }
    return { full: rows + 1, span: cols, rem: 0, vertical: pick(2) === 0, gaps };
  }
  if (pattern === 1 && soloQuestion >= 15) {
    const layout = staggerLayout();
    if (layout) return layout;
  }
  if (soloQuestion >= 25) {
    // Pick uniformly among eligible families, including the regular layout.
    const choices = [null, gapLayout(n, limit), staggerLayout(), scatteredLayout()];
    if (soloQuestion >= 35) choices.push(structuredLayout(n, limit, "Z"));
    if (soloQuestion >= 45) choices.push(structuredLayout(n, limit, "I"));
    if (soloQuestion >= 55) choices.push(structuredLayout(n, limit, "alternating"));
    const eligible = choices.filter((layout, i) => i === 0 || layout);
    const layout = eligible[pick(eligible.length)];
    if (layout) return layout;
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
