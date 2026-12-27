/* The data and the text formats of the Swolemate apps. The exercises are a part of Day A in the demo program
   (ProgramFixtures.swift), and the last results come from its demo history (AppModel+Demo.swift). Watch.astro and
   WorkoutPhone.astro write their first screen with them, and the scripts all the others. */

export interface Exercise {
	name: string;
	figure: "benchPress" | "seatedRow";
	unit: string;
	phoneUnit: string;
	spokenUnit: string;
	kg: number;
	stepKg: number;
	reps: { min: number; max: number };
	sets: number;
	restSeconds: number;
	lastTime: string;
	/** The number of exercises of Day A that are finished before this one. */
	finishedBefore: number;
}

/* The demo has only the second and the third exercise of Day A. */
const DAY_EXERCISES = 5;

const BENCH_PRESS: Exercise = {
	name: "Dumbbell bench press",
	figure: "benchPress",
	unit: "kg / hand",
	phoneUnit: "kg per hand",
	spokenUnit: "kilograms per hand",
	kg: 12.5,
	stepKg: 1.25,
	reps: { min: 8, max: 10 },
	sets: 3,
	restSeconds: 90,
	lastTime: "Last time 11.25 kg / hand × 10",
	finishedBefore: 1,
};

const CABLE_ROW: Exercise = {
	name: "Seated cable row",
	figure: "seatedRow",
	unit: "kg",
	phoneUnit: "kg",
	spokenUnit: "kilograms",
	kg: 45,
	stepKg: 2.5,
	reps: { min: 10, max: 12 },
	sets: 3,
	restSeconds: 90,
	lastTime: "Last time 42.5 kg × 12",
	finishedBefore: 2,
};

export const PROGRAM = [BENCH_PRESS, CABLE_ROW];

export const HEART_RATE = 129;

export interface WorkoutSet {
	exercise: Exercise;
	number: number;
	weight: number;
	reps: number;
}

export const EFFORTS = [
	{ id: "easy", name: "Easy", explanation: "3 or more reps left" },
	{ id: "twoLeft", name: "2 left", explanation: "1 or 2 reps left" },
	{ id: "limit", name: "Limit", explanation: "No reps left" },
] as const;

export type EffortId = (typeof EFFORTS)[number]["id"];

const firstSet = (exercise: Exercise): WorkoutSet => ({
	exercise,
	number: 1,
	weight: exercise.kg,
	reps: exercise.reps.max,
});

export const OPENING_SET: WorkoutSet = { ...firstSet(BENCH_PRESS), number: 2 };

export const isLastSet = ({ number, exercise }: WorkoutSet) => number === exercise.sets;

/** After the last exercise the program starts again, so that the demo has no end. */
export const exerciseAfter = (exercise: Exercise): Exercise =>
	PROGRAM[(PROGRAM.indexOf(exercise) + 1) % PROGRAM.length] ?? BENCH_PRESS;

export const setAfter = (set: WorkoutSet): WorkoutSet =>
	isLastSet(set) ? firstSet(exerciseAfter(set.exercise)) : { ...set, number: set.number + 1 };

export const formatKg = (kg: number) => String(Number(kg.toFixed(2)));

export const formatClock = (seconds: number) =>
	`${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

export const setNumberText = ({ number, exercise }: WorkoutSet) => `Set ${number}/${exercise.sets}`;

export const setOfText = ({ number, exercise }: WorkoutSet) => `${number} of ${exercise.sets}`;

export const workoutListText = ({ finishedBefore }: Exercise) =>
	`${finishedBefore} of ${DAY_EXERCISES}`;

export const repUnit = (reps: number) => (reps === 1 ? "rep" : "reps");

export const repRange = ({ reps }: Exercise) => `${reps.min}–${reps.max}`;

export const repsText = (exercise: Exercise) => `${repRange(exercise)} reps`;

export const targetText = ({ exercise, weight }: WorkoutSet) =>
	`${formatKg(weight)} ${exercise.unit} · ${repsText(exercise)}`;

export const planText = (exercise: Exercise) => `${exercise.sets} × ${repRange(exercise)}`;

export const summaryText = (exercise: Exercise) =>
	`${planText(exercise)} reps, ${formatKg(exercise.kg)} ${exercise.unit}`;

/** The width of a number in em, in bold SF Pro with digits of one width. The CSS makes a long number smaller with it. */
export const numberWidth = (text: string) =>
	[...text].reduce((width, character) => width + (character === "." ? 0.3 : 0.65), 0);
