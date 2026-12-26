/** The measurements of the words in a display-line, in em. Measure them again when the words change. */
export interface LineSize {
	em: number;
	/** The part of the line where letters go below the edge, for on-edge. */
	tails?: { start: number; end: number } | undefined;
}

/** The inline style for display-line and on-edge in global.css. */
export function lineStyle({ em, tails }: LineSize) {
	return { "--em": em, "--tails-start": tails?.start, "--tails-end": tails?.end };
}
