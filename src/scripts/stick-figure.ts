/* The numbers are a copy of StickFigurePoses.swift and StickFigureCanvas.swift in the Swolemate repository. Positions go
   from 0 to 1 on the stage, a square in the middle of the box. */
import type { Exercise } from "./workout-program";

type Point = readonly [x: number, y: number];

const JOINTS = [
	"head",
	"neck",
	"shoulderL",
	"shoulderR",
	"elbowL",
	"elbowR",
	"handL",
	"handR",
	"hip",
	"kneeL",
	"kneeR",
	"ankleL",
	"ankleR",
] as const;

type Pose = Record<(typeof JOINTS)[number], Point>;

interface Track {
	start: Pose;
	end: Pose;
	stillAt: number;
	bench: { x: number; y: number; width: number; height: number };
	lines: [Point, Point][];
	pulley?: Point;
}

const PRESS_TOP: Pose = {
	head: [0.22, 0.6],
	neck: [0.3, 0.63],
	shoulderL: [0.34, 0.63],
	shoulderR: [0.38, 0.64],
	elbowL: [0.35, 0.49],
	elbowR: [0.39, 0.5],
	handL: [0.36, 0.35],
	handR: [0.4, 0.36],
	hip: [0.6, 0.64],
	kneeL: [0.74, 0.68],
	kneeR: [0.77, 0.69],
	ankleL: [0.74, 0.86],
	ankleR: [0.77, 0.86],
};

const ROW_REACH: Pose = {
	head: [0.35, 0.34],
	neck: [0.35, 0.42],
	shoulderL: [0.34, 0.46],
	shoulderR: [0.37, 0.47],
	elbowL: [0.48, 0.51],
	elbowR: [0.51, 0.52],
	handL: [0.62, 0.56],
	handR: [0.65, 0.57],
	hip: [0.31, 0.69],
	kneeL: [0.49, 0.66],
	kneeR: [0.52, 0.67],
	ankleL: [0.68, 0.72],
	ankleR: [0.7, 0.74],
};

const TRACKS: Record<Exercise["figure"], Track> = {
	benchPress: {
		start: PRESS_TOP,
		end: {
			...PRESS_TOP,
			elbowL: [0.34, 0.74],
			elbowR: [0.39, 0.75],
			handL: [0.36, 0.58],
			handR: [0.4, 0.59],
		},
		stillAt: 0.25,
		bench: { x: 0.18, y: 0.67, width: 0.48, height: 0.045 },
		lines: [
			[
				[0.26, 0.715],
				[0.26, 0.86],
			],
			[
				[0.58, 0.715],
				[0.58, 0.86],
			],
		],
	},
	seatedRow: {
		start: ROW_REACH,
		end: {
			...ROW_REACH,
			head: [0.28, 0.34],
			neck: [0.29, 0.42],
			shoulderL: [0.28, 0.46],
			shoulderR: [0.31, 0.47],
			elbowL: [0.19, 0.57],
			elbowR: [0.23, 0.58],
			handL: [0.35, 0.56],
			handR: [0.38, 0.57],
		},
		stillAt: 0.85,
		bench: { x: 0.18, y: 0.71, width: 0.34, height: 0.045 },
		lines: [
			[
				[0.25, 0.755],
				[0.25, 0.86],
			],
			[
				[0.46, 0.755],
				[0.46, 0.86],
			],
			[
				[0.72, 0.67],
				[0.76, 0.86],
			],
			[
				[0.9, 0.18],
				[0.9, 0.86],
			],
		],
		pulley: [0.89, 0.57],
	},
};

/** The viewBox of each figure. The CSS scales it to the space on the screen. */
export const BOXES = { set: { width: 370, height: 260 }, rest: { width: 150, height: 150 } };

export type FigureBox = keyof typeof BOXES;

const INSET = 10;
const FLOOR_MARGIN = 18;
/* From LiveExerciseDetails.swift. */
const SECONDS_PER_REP = 3.4;

const mix = (from: Point, to: Point, t: number): Point => [
	from[0] + (to[0] - from[0]) * t,
	from[1] + (to[1] - from[1]) * t,
];

function poseAt({ start, end }: Track, progress: number): Pose {
	const pose = { ...start };
	for (const joint of JOINTS) pose[joint] = mix(start[joint], end[joint], progress);
	return pose;
}

/** One path for each part of the figure, in the drawing order. Only the d of a path changes with the progress. */
export function figureParts(
	name: Exercise["figure"],
	box: FigureBox,
	progress = TRACKS[name].stillAt,
): { look: string; d: string }[] {
	const track = TRACKS[name];
	const pose = poseAt(track, progress);
	const { width, height } = BOXES[box];
	const side = Math.min(width, height) - 2 * INSET;
	const left = (width - side) / 2;
	const top = (height - side) / 2;
	const place = ([x, y]: Point): Point => [left + x * side, top + y * side];

	const text = (value: number) => value.toFixed(2);
	const line = (...points: Point[]) =>
		`M${points.map((point) => place(point).map(text).join(" ")).join("L")}`;
	const circle = (center: Point, radius: number) => {
		const [x, y] = place(center);
		const size = text(radius);
		return `M${text(x - radius)} ${text(y)}a${size} ${size} 0 1 0 ${text(2 * radius)} 0a${size} ${size} 0 1 0 ${text(-2 * radius)} 0z`;
	};
	const bar = (x: number, y: number, barWidth: number, barHeight: number) =>
		`M${text(x)} ${text(y)}h${text(barWidth)}v${text(barHeight)}h${text(-barWidth)}z`;
	const dumbbell = (hand: Point) => {
		const [x, y] = place(hand);
		const span = 0.045 * side;
		const head = 0.042 * side;
		const heads = [-span - 0.4 * head, span - 0.25 * head]
			.map((dx) => bar(x + dx, y - 0.55 * head, 0.65 * head, 1.1 * head))
			.join("");
		return `M${text(x - span)} ${text(y)}h${text(2 * span)}${heads}`;
	};

	const { bench, lines, pulley } = track;
	const [benchX, benchY] = place([bench.x, bench.y]);
	const hands = mix(pose.handL, pose.handR, 0.5);
	const floorY = text(top + 0.86 * side);
	const floorStart = Math.min(left, FLOOR_MARGIN);
	const floorEnd = Math.max(left + side, width - FLOOR_MARGIN);

	return [
		{ look: "floor", d: `M${text(floorStart)} ${floorY}H${text(floorEnd)}` },
		{ look: "bench", d: bar(benchX, benchY, bench.width * side, bench.height * side) },
		...lines.map((points) => ({ look: "prop", d: line(...points) })),
		...(pulley
			? [
					{ look: "pulley", d: circle(pulley, 3.8) },
					{ look: "cable", d: line(pulley, hands) },
				]
			: []),
		{ look: "limb back", d: line(pose.hip, pose.kneeL, pose.ankleL) },
		{ look: "limb back", d: line(pose.shoulderL, pose.elbowL, pose.handL) },
		{ look: "torso", d: line(pose.neck, pose.hip) },
		{ look: "limb shoulders", d: line(pose.shoulderL, pose.neck, pose.shoulderR) },
		{ look: "limb", d: line(pose.hip, pose.kneeR, pose.ankleR) },
		{ look: "limb", d: line(pose.shoulderR, pose.elbowR, pose.handR) },
		{ look: "head", d: circle(pose.head, 0.056 * side) },
		...(pulley
			? [{ look: "handle", d: circle(hands, 0.028 * side) }]
			: [
					{ look: "dumbbell far", d: dumbbell(pose.handL) },
					{ look: "dumbbell", d: dumbbell(pose.handR) },
				]),
		...[pose.shoulderR, pose.elbowR].flatMap((joint) => [
			{ look: "halo", d: circle(joint, 6.4) },
			{ look: "joint", d: circle(joint, 3.2) },
		]),
	];
}

/** Moves the large figure through one rep, from its still pose back to it. The return value stops it. */
export function moveFigure(svg: SVGSVGElement, name: Exercise["figure"]): () => void {
	const paths = svg.querySelectorAll("path");
	const firstPhase = Math.acos(1 - 2 * TRACKS[name].stillAt) / (2 * Math.PI);
	const draw = (progress?: number) => {
		for (const [index, { d }] of figureParts(name, "set", progress).entries()) {
			paths[index]?.setAttribute("d", d);
		}
	};
	let startedAt: number | undefined;
	let frame = requestAnimationFrame(function step(now) {
		startedAt ??= now;
		const phase = (now - startedAt) / 1000 / SECONDS_PER_REP;
		if (phase >= 1) return draw();
		draw(0.5 - 0.5 * Math.cos(2 * Math.PI * (firstPhase + phase)));
		frame = requestAnimationFrame(step);
	});
	return () => {
		cancelAnimationFrame(frame);
		draw();
	};
}
