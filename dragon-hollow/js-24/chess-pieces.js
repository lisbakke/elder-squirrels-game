// The chess pieces, drawn for Dragon Hollow on a 45 by 45 square.
import { svg } from './util.js';

const FOOT = 'M9.5 39.5V37Q9.5 33 14 32.5H31Q35.5 33 35.5 37V39.5Z';
// Filled shapes first, then the lines drawn over them, then dots as [x, y, size].
const DRAWN = {
  P: [['M17.5 20C18 26 15 28 13.5 32.5H31.5C30 28 27 26 27.5 20Z', FOOT], [], [], [[22.5, 13.5, 6.2]]],
  R: [['M11.5 8H17V11.5H20V8H25V11.5H28V8H33.5V16L30 19.5V29L32 32.5H13L15 29V19.5L11.5 16Z', FOOT], ['M15.5 19.5H29.5', 'M15.5 28.5H29.5']],
  B: [['M22.5 9C29 14 32 19 30.5 24Q29.5 27.5 26 29L27 32.5H18L19 29Q15.5 27.5 14.5 24C13 19 16 14 22.5 9Z', FOOT], ['M22.5 15.5V23.5', 'M18.5 19.5H26.5'], [], [[22.5, 7.5, 2.7]]],
  N: [['M13.5 32.5C13.5 26.5 20 24 20.5 19C18 21.5 15 22 13.5 24.5C12 27 8 26.5 7.5 23C7.5 19 11.5 15 13.5 11.5L13.5 6L18.5 9C28 8.5 34 17 32 32.5Z', FOOT], ['M22 12.5C27.5 15.5 29 21 28 28'], [[16.4, 14.6, 1.6], [10.4, 22.4, 0.9]]],
  Q: [['M11.5 32.5L7.5 14.5L14.8 23L16 10.5L22.5 21.5L29 10.5L30.2 23L37.5 14.5L33.5 32.5Z', FOOT], ['M12.5 28.5Q22.5 25.5 32.5 28.5'], [], [[7.3, 13, 2.7], [15.9, 9, 2.7], [29.1, 9, 2.7], [37.7, 13, 2.7]]],
  K: [['M20.7 3.5H24.3V6.7H27.5V10.3H24.3V14H20.7V10.3H17.5V6.7H20.7Z', 'M22.5 24C18 18.5 18.5 14.5 22.5 13C26.5 14.5 27 18.5 22.5 24Z', 'M12 32.5C5.5 25 8.5 16.5 15.5 17C19.5 17.5 21.5 20.5 22.5 24C23.5 20.5 25.5 17.5 29.5 17C36.5 16.5 39.5 25 33 32.5Z', FOOT], ['M12.5 28.5Q22.5 25.5 32.5 28.5']],
};

export function piece(p) {
  const white = p === p.toUpperCase(), [shapes, lines = [], dots = [], balls = []] = DRAWN[p.toUpperCase()];
  const fill = white ? '#fffaf0' : '#54407f', ink = white ? '#35264d' : '#1f1433', over = white ? '#35264d' : '#e6dafc';
  const edge = { fill, stroke: ink, 'stroke-width': 1.8, 'stroke-linejoin': 'round' };
  return svg('svg', { viewBox: '0 0 45 45', 'aria-hidden': 'true' },
    ...shapes.map((d) => svg('path', { d, ...edge })), ...balls.map(([cx, cy, r]) => svg('circle', { cx, cy, r, ...edge })),
    ...lines.map((d) => svg('path', { d, fill: 'none', stroke: over, 'stroke-width': 1.7, 'stroke-linecap': 'round' })),
    ...dots.map(([cx, cy, r]) => svg('circle', { cx, cy, r, fill: over })));
}
