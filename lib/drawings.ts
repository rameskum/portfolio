// Keys for the pixel drawing on a rack unit. Content names one of these, so a
// typo fails the build.
export const DRAWING_KEYS = ['bays', 'tally', 'dots', 'barcode'] as const;

export type DrawingKey = (typeof DRAWING_KEYS)[number];
