import type { DrawingKey } from '@/lib/drawings';

// Pixel drawings for the rack, one unit per cell. Every one is decoration and
// hidden from assistive technology; the unit's label carries its name.

type Rect = [cls: string, x: number, y: number, width: number, height: number];

function Pixels({ rects }: { rects: Rect[] }) {
  return rects.map(([cls, x, y, width, height]) => (
    <rect key={`${cls}-${x}-${y}`} className={cls} x={x} y={y} width={width} height={height} />
  ));
}

function Art({ viewBox, className, children }: {
  viewBox: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <svg className={className} viewBox={viewBox} preserveAspectRatio="none" aria-hidden="true">
      {children}
    </svg>
  );
}

const plate = (height: number): Rect[] => [
  ['p-plate', 0, 0, 90, height],
  ['p-hi', 0, 0, 90, 1],
  ['p-lo', 0, height - 1, 90, 1],
];

const screws: Rect[] = [2, 87].flatMap((x) => [3, 10].map((y): Rect => ['p-dk', x, y, 1, 1]));

const screen: Rect = ['p-dk', 60, 2, 25, 10];

const range = (length: number) => Array.from({ length }, (_, i) => i);

export type UnitDrawing = DrawingKey | 'about' | 'resume' | 'dog';

const UNIT_ART: Record<UnitDrawing, Rect[]> = {
  // Head and shoulders.
  about: [screen, ['p-lab', 71, 3, 4, 4], ['p-led', 68, 8, 10, 3]],
  // A golden retriever's face.
  dog: [
    screen,
    ['p-gold', 70, 3, 6, 8],
    ['p-fur', 67, 4, 3, 6],
    ['p-fur', 76, 4, 3, 6],
    ['p-cream', 71, 7, 4, 4],
    ['p-nose', 71, 5, 1, 1],
    ['p-nose', 74, 5, 1, 1],
    ['p-nose', 72, 7, 2, 1],
  ],
  resume: [
    ['p-dk', 50, 5, 35, 4],
    ['p-pap', 52, 5, 31, 1],
    ['p-pl', 52, 6, 31, 1],
  ],
  // Eight drive bays, one for each host, in two groups of four.
  bays: range(8).flatMap((i): Rect[] => {
    const x = 60 + i * 3 + (i > 3 ? 1 : 0);
    return [['p-bay', x, 2, 2, 10], ['p-led', x, 10, 1, 1]];
  }),
  // Tally marks struck through.
  tally: [
    screen,
    ...range(4).map((i): Rect => ['p-lab', 66 + i * 3, 4, 1, 6]),
    ...range(13).map((i): Rect => ['p-led', 64 + i, 9 - Math.floor(i / 2), 1, 1]),
  ],
  dots: [
    screen,
    ...range(8).flatMap((a) =>
      range(3).map((b): Rect => [(a * 7 + b * 3) % 5 ? 'p-lab' : 'p-led', 62 + a * 3, 3 + b * 3, 1, 1])
    ),
  ],
  barcode: [
    screen,
    ...[[2, 1], [4, 2], [7, 1], [9, 1], [11, 3], [15, 1], [17, 2], [20, 1], [22, 1]].map(
      ([x, width]): Rect => ['p-lab', 60 + x, 3, width, 8]
    ),
  ],
};

// A project's own drawing again, without the unit around it, for its panel.
export function Screen({ drawing }: { drawing: DrawingKey }) {
  return (
    <svg className="rk-screen" viewBox="60 2 25 10" shapeRendering="crispEdges" aria-hidden="true">
      <Pixels rects={UNIT_ART[drawing]} />
    </svg>
  );
}

export function Window() {
  return (
    <svg className="rk-window" viewBox="0 0 32 26" shapeRendering="crispEdges" aria-hidden="true">
      <Pixels
        rects={[
          ['p-frame', 0, 0, 32, 26],
          ['p-night', 1, 1, 14, 24],
          ['p-night', 17, 1, 14, 24],
          ['p-moon', 24, 4, 4, 4],
        ]}
      />
    </svg>
  );
}

export function UnitArt({ drawing }: { drawing: UnitDrawing }) {
  return (
    <Art viewBox="0 0 90 14">
      <Pixels rects={[...plate(14), ...screws]} />
      <rect className="p-led blink" x={6} y={6} width={3} height={3} />
      <Pixels rects={UNIT_ART[drawing]} />
    </Art>
  );
}

export function PatchPanel() {
  const ports = range(13).flatMap((i): Rect[] => {
    const port: Rect = ['p-dk', 8 + i * 6, 2, 4, 3];
    return [1, 2, 5, 8].includes(i) ? [port, ['p-am', 9 + i * 6, 3, 2, 1]] : [port];
  });
  return (
    <div className="rk-blank">
      <Art viewBox="0 0 90 7">
        <Pixels rects={[...plate(7), ...ports]} />
      </Art>
    </div>
  );
}

export function Vent() {
  const slots = range(20).map((i): Rect => ['p-dk', 6 + i * 4, 2, 2, 3]);
  return (
    <div className="rk-blank">
      <Art viewBox="0 0 90 7">
        <Pixels rects={[...plate(7), ...slots]} />
      </Art>
    </div>
  );
}

export function Sheet() {
  const lines = [[8, 24], [10, 21], [12, 25], [14, 18], [16, 24], [18, 20], [20, 23]].map(
    ([y, width]): Rect => ['p-pl', 3, y, width, 1]
  );
  return (
    <Art viewBox="0 0 32 24" className="rk-sheet">
      <Pixels
        rects={[
          ['p-pap', 0, 0, 27, 24],
          ['p-pap', 27, 5, 5, 19],
          ['p-pl', 27, 0, 1, 5],
          ['p-pl', 28, 4, 4, 1],
          ['p-acc', 3, 3, 12, 2],
          ...lines,
        ]}
      />
    </Art>
  );
}

// Two columns of puffs, each a cell wide and two tall. --i is a puff's place in
// its column's cycle and --n the number in it, so they are spread evenly.
const PUFFS: { x: number; start: number }[] = [
  { x: 4, start: 0 },
  { x: 7, start: 1.4 },
];
const PUFFS_PER_COLUMN = 4;

export function Mug() {
  return (
    <Art viewBox="0 0 14 16" className="rk-mug">
      {/* Today's four marks: the picture when nothing moves. */}
      <g className="st-still">
        <Pixels
          rects={[
            ['p-pl', 4, 0, 1, 2],
            ['p-pl', 5, 2, 1, 2],
            ['p-pl', 8, 1, 1, 2],
            ['p-pl', 7, 3, 1, 2],
          ]}
        />
      </g>
      <g className="st">
        {PUFFS.flatMap(({ x, start }) =>
          range(PUFFS_PER_COLUMN).map((i) => (
            <rect
              key={`${x}-${i}`}
              className="p-pl pf"
              style={{ '--i': start + i, '--n': PUFFS_PER_COLUMN } as React.CSSProperties}
              x={x}
              y={4}
              width={1}
              height={2}
            />
          ))
        )}
      </g>
      <Pixels
        rects={[
          ['p-acc', 1, 6, 10, 10],
          ['p-dk', 2, 6, 8, 1],
          ['p-acc', 11, 8, 3, 1],
          ['p-acc', 13, 9, 1, 4],
          ['p-acc', 11, 13, 3, 1],
          ['p-pap', 3, 9, 1, 5],
        ]}
      />
    </Art>
  );
}
