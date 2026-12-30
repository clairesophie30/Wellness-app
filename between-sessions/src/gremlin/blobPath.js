/**
 * Draws a soft, lumpy "blob" outline as an SVG path: `points` points around an
 * ellipse at (cx, cy) with radii rx/ry, joined by arcs that bulge outward.
 * The whole gremlin is built from these, which gives it its fuzzy shape.
 */
export function blobPath(cx, cy, rx, ry, points, bulge = 0.62) {
  const vertices = [];
  for (let i = 0; i < points; i++) {
    const angle = (i / points) * Math.PI * 2;
    vertices.push([cx + Math.cos(angle) * rx, cy + Math.sin(angle) * ry]);
  }

  let d = `M${vertices[0][0].toFixed(1)},${vertices[0][1].toFixed(1)}`;
  for (let i = 0; i < points; i++) {
    const [x1, y1] = vertices[i];
    const [x2, y2] = vertices[(i + 1) % points];
    const chord = Math.hypot(x2 - x1, y2 - y1);
    const radius = Math.max(chord * bulge, chord / 2 + 0.1);
    d += ` A${radius.toFixed(1)},${radius.toFixed(1)} 0 0 1 ${x2.toFixed(1)},${y2.toFixed(1)}`;
  }
  return `${d} Z`;
}
