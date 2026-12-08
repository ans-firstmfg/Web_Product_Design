// A small, original Möbius surface rendered as vector artwork. Geometry and
// lighting are computed once; the browser only draws the resulting SVG faces.
type Point = [number, number, number];
const segments = 112;
const strips = 4;
const tau = Math.PI * 2;

function surface(t: number, width: number): Point {
  const radius = 1 + width * Math.cos(t / 2);
  const x = 106 * radius * Math.cos(t);
  const y = 124 * radius * Math.sin(t);
  const z = 112 * width * Math.sin(t / 2) + 9 * Math.sin(2 * t);
  // A three-quarter view gives the half twist its sculptural silhouette.
  const tilt = 0.48;
  const turn = -0.38;
  const roll = -0.3;
  const tiltedY = y * Math.cos(tilt) - z * Math.sin(tilt);
  const tiltedZ = y * Math.sin(tilt) + z * Math.cos(tilt);
  const turnedX = x * Math.cos(turn) + tiltedZ * Math.sin(turn);
  const turnedZ = -x * Math.sin(turn) + tiltedZ * Math.cos(turn);
  return [
    turnedX * Math.cos(roll) - tiltedY * Math.sin(roll),
    turnedX * Math.sin(roll) + tiltedY * Math.cos(roll),
    turnedZ,
  ];
}

function lighting(t: number, width: number) {
  const p = surface(t, width);
  const along = surface(t + 0.001, width).map((v, i) => v - p[i]);
  const across = surface(t, width + 0.001).map((v, i) => v - p[i]);
  const normal = [
    along[1] * across[2] - along[2] * across[1],
    along[2] * across[0] - along[0] * across[2],
    along[0] * across[1] - along[1] * across[0],
  ];
  const length = Math.hypot(...normal);
  const side = normal[2] < 0 ? -1 : 1;
  const light = [-0.46, -0.55, 0.7];
  const diffuse = Math.max(
    0,
    normal.reduce((sum, n, i) => sum + (n * side * light[i]) / length, 0),
  );
  const brightness = -0.32 + diffuse * 0.98;
  const tone = brightness > 0 ? "--ribbon-highlight" : "--ribbon-shadow";
  const mix = Math.round(Math.abs(brightness) * 100);
  return `color-mix(in srgb, var(${tone}) ${mix}%, var(--accent))`;
}

const faces = Array.from({ length: segments * strips }, (_, index) => {
  const segment = Math.floor(index / strips);
  const strip = index % strips;
  const t = (segment * tau) / segments;
  const nextT = ((segment + 1) * tau) / segments;
  const width = -0.3 + (strip * 0.6) / strips;
  const nextWidth = -0.3 + ((strip + 1) * 0.6) / strips;
  const points = [
    surface(t, width),
    surface(nextT, width),
    surface(nextT, nextWidth),
    surface(t, nextWidth),
  ];
  return {
    points: points
      .map(([x, y]) => `${(170 + x).toFixed(2)},${(170 + y).toFixed(2)}`)
      .join(" "),
    depth: points.reduce((sum, point) => sum + point[2], 0) / points.length,
    color: lighting((t + nextT) / 2, (width + nextWidth) / 2),
  };
}).sort((a, b) => a.depth - b.depth);

export function RibbonDefinitions() {
  return (
    <svg
      className="ribbon-definitions"
      width="0"
      height="0"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <g id="veluee-ribbon-surface">
          {faces.map((face, index) => (
            <polygon
              key={index}
              points={face.points}
              fill={face.color}
              stroke={face.color}
              strokeWidth="0.65"
              strokeLinejoin="round"
            />
          ))}
        </g>
      </defs>
    </svg>
  );
}
