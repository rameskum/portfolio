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
