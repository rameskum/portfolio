// Joey, a golden retriever, in pixels. Each string is a row and each letter a
// colour; a dot is empty. The drawings are decoration: the text beside them
// says who this is.

const COLOURS: Record<string, string> = {
  G: 'p-gold',
  F: 'p-fur',
  C: 'p-cream',
  N: 'p-nose',
  R: 'p-acc',
  T: 'p-am',
};

const SITTING = [
  '............FF......',
  '...........FFGGG....',
  '..........FFFGNGG...',
  '..........FFGGGGGCNN',
  '..........FFGGGGCCC.',
  '..........FFFGGCC...',
  '...........FRRRR....',
  '...........GGGTC....',
  '.........GGGGGCC....',
  '........GGGGGGCC....',
  '.......GGGGGGGCC....',
  '......GGGGGGGGGC....',
  '.C....GGGFFFGGGG....',
  'CGC..GGGFGGGFGGG....',
  'CGGC.GGFGGGGGFGG....',
  '.CGGGGGFGGGGGFGG....',
  '..CCGGGFGGGCCGCC....',
  '.....CCCCC..CCCC....',
];

const SLEEPING = [
  '...............FFF......',
  '......GGGGGGGGFFFGG.....',
  '....GGGGGGGGGGFFFGGG....',
  '...GGGGGGGGGGGFFGGGGG...',
  '..GGGGGGGGGGGGFGNNGGCCNN',
  '.GGGGGGGGGGGGFFGGCCCCCCN',
  '.GGGFFFGGGGGGGGCCCCCCC..',
  'CCFFGGGGGGGGCCCC........',
  '.CCGGGGGGCCCCCCCC.......',
];

function Dog({ rows, className }: { rows: string[]; className: string }) {
  return (
    <svg
      className={className}
      viewBox={`0 0 ${rows[0].length} ${rows.length}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {rows.flatMap((row, y) =>
        [...row].map((letter, x) =>
          COLOURS[letter] ? (
            // Slightly over one unit, so no seam shows between neighbours.
            <rect key={`${x}-${y}`} className={COLOURS[letter]} x={x} y={y} width={1.03} height={1.03} />
          ) : null
        )
      )}
    </svg>
  );
}

export function SittingDog({ className }: { className: string }) {
  return <Dog rows={SITTING} className={className} />;
}

export function SleepingDog({ className }: { className: string }) {
  return <Dog rows={SLEEPING} className={className} />;
}

// Joey as it is drawn on the main page, where he moves. Each pose is a stack of
// rows placed at an offset, so a pose taller than the 24 by 9 box overflows
// upward instead of moving the page. A colour is one path of horizontal runs,
// which keeps this drawing small. Each run is a hair over its size, as the
// cells above are, so no seam shows between neighbours. The dogs inside the
// panels never move and stay as they are above.
type Pose = [rows: string[], x: number, y: number];

const BREATH: Pose = [[
  '.......GGGGGGGG.........',
  '.....G..................',
  '...G....................',
  '..G.....................',
], 0, 0];

// Today's sleeping dog with the tail split off, so the tail can move apart.
const SLEEPING_BODY: Pose = [[
  '...............FFF......',
  '......GGGGGGGGFFFGG.....',
  '....GGGGGGGGGGFFFGGG....',
  '...GGGGGGGGGGGFFGGGGG...',
  '..GGGGGGGGGGGGFGNNGGCCNN',
  '.GGGGGGGGGGGGFFGGCCCCCCN',
  '.GGGFFFGGGGGGGGCCCCCCC..',
  '....GGGGGGGGCCCC........',
  '...GGGGGGCCCCCCCC.......',
], 0, 0];

const HALF: Pose = [[
  '...............FFF......',
  '..............FFFGG.....',
  '..............FFFGGG....',
  '......GGGGGGGGFFGNGGG...',
  '....GGGGGGGGGGFFGGGGCCNN',
  '...GGGGGGGGGGFFGGCCCCCCN',
  '..GGGGGGGGGGGGGCCCCCCC..',
  '.GGGGGGGGGGGGGGGCCC.....',
  '.GGGFFFGGGGGGGGGCCC.....',
  '....GGGGGGGGCCCGGCCCCC..',
  '...GGGGGGCCCCCCCCCCCCCC.',
], 0, -2];

const UP: Pose = [[
  '................FF......',
  '...............FFGGG....',
  '..............FFFGNGG...',
  '..............FFGGGGGCNN',
  '..............FFGGGGCCC.',
  '......GGGGGGG.FFFGGCC...',
  '....GGGGGGGGGGGRRRR.....',
  '...GGGGGGGGGGGGGGTCC....',
  '..GGGGGGGGGGGGGGGCCC....',
  '.GGGGGGGGGGGGGGGGCCC....',
  '.GGGFFFGGGGGGGGGGCCC....',
  '....GGGGGGGGCCCGGGCCCC..',
  '...GGGGGGCCCCCCCCCCCCCC.',
], 0, -4];

const TAIL_DOWN: Pose = [['CCFF', '.CC.'], 0, 7];
const TAIL_UP: Pose = [['C...', 'CC..', '.GF.', '..FFF'], -1, 4];

function paths(...poses: Pose[]) {
  const runs: Record<string, string> = {};
  for (const [rows, ox, oy] of poses) {
    rows.forEach((row, y) => {
      for (let x = 0; x < row.length; ) {
        let n = 1;
        while (row[x + n] === row[x]) n++;
        if (COLOURS[row[x]]) runs[row[x]] = (runs[row[x]] ?? '') + `M${x + ox} ${y + oy}h${n + 0.03}v1.03h-${n + 0.03}z`;
        x += n;
      }
    });
  }
  return Object.entries(runs).map(([letter, d]) => <path key={letter} className={COLOURS[letter]} d={d} />);
}

// The gold square over his eye in the raised pose shows for a moment to blink.
export function MovingDog({ className }: { className: string }) {
  return (
    <svg
      className={`${className} rk-joey`}
      viewBox="0 0 24 9"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <g className="j-sleep">
        {paths(SLEEPING_BODY, TAIL_DOWN)}
        <g className="j-breath">{paths(BREATH)}</g>
        <path className="p-pl j-z" d="M0 0h4v1h-1v1h-1v1h2v1h-4v-1h1v-1h1v-1h-2z" />
      </g>
      <g className="j-half">{paths(HALF, TAIL_DOWN)}</g>
      <g className="j-up">
        {paths(UP)}
        <g className="j-wag-a">{paths(TAIL_DOWN)}</g>
        <g className="j-wag-b">{paths(TAIL_UP)}</g>
        <rect className="p-gold j-blink" x="18" y="-2" width="1.03" height="1.03" />
      </g>
    </svg>
  );
}
