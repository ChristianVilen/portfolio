import {
	EFFORTS,
	type EffortId,
	formatClock,
	formatKg,
	isLastSet,
	OPENING_SET,
	repUnit,
	setAfter,
	setOfText,
	type WorkoutSet,
} from "./workout-program";

const UNDO_SECONDS = 5;

export const LIMITS = { weight: { min: 0, max: 500 }, reps: { min: 1, max: 100 } };

export type Field = keyof typeof LIMITS;

export const clamp = (field: Field, value: number) =>
	Math.min(LIMITS[field].max, Math.max(LIMITS[field].min, value));

export const spokenValue = (field: Field, value: number, { exercise }: WorkoutSet) =>
	field === "weight" ? `${formatKg(value)} ${exercise.spokenUnit}` : `${value} ${repUnit(value)}`;

interface Rest {
	startedAt: number;
	elapsedSeconds: number;
	finished: WorkoutSet;
	effort?: EffortId;
	/** The rest after the last set of an exercise asks for the effort first. */
	isQuestionOpen: boolean;
}

/** A listener gets a message only when a screen reader must say it. */
type Listener = (message?: string) => void;

export class Workout {
	/** During a rest, this is already the next set. */
	current: Readonly<WorkoutSet> = OPENING_SET;
	/** One rest is one object, so a reference to it tells two rests apart. */
	rest: Rest | undefined;
	#timer: number | undefined;
	#listeners: Listener[] = [];

	subscribe(listener: Listener): void {
		this.#listeners.push(listener);
	}

	#notify(message?: string): void {
		for (const listener of this.#listeners) listener(message);
	}

	restClock({ elapsedSeconds, finished }: Rest) {
		const { restSeconds } = finished.exercise;
		const left = restSeconds - elapsedSeconds;
		return {
			text: left > 0 ? formatClock(left) : `+${formatClock(-left)}`,
			progress: Math.min(1, elapsedSeconds / restSeconds),
			isReady: left <= 0,
		};
	}

	#tick(): void {
		const { rest } = this;
		if (!rest) return;
		const elapsedSeconds = Math.floor((Date.now() - rest.startedAt) / 1000);
		if (elapsedSeconds === rest.elapsedSeconds) return;
		const wasReady = this.restClock(rest).isReady;
		rest.elapsedSeconds = elapsedSeconds;
		const isNowReady = !wasReady && this.restClock(rest).isReady;
		if (isNowReady) rest.isQuestionOpen = false;
		this.#notify(isNowReady ? "Rest is over. Start the next set." : undefined);
	}

	finishSet(): void {
		if (this.rest) return;
		const finished = this.current;
		const { exercise, number, weight, reps } = finished;
		const isLast = isLastSet(finished);
		this.rest = { startedAt: Date.now(), elapsedSeconds: 0, finished, isQuestionOpen: isLast };
		this.current = setAfter(finished);
		this.#timer = window.setInterval(() => this.#tick(), 250);
		this.#notify(
			`Set ${number} logged, ${spokenValue("weight", weight, finished)}, ${spokenValue("reps", reps, finished)}. The rest timer runs for ${exercise.restSeconds} seconds.${isLast ? " How hard was the last set?" : ""}`,
		);
	}

	get canUndo(): boolean {
		return this.rest !== undefined && this.rest.elapsedSeconds < UNDO_SECONDS;
	}

	undo(): void {
		const { rest } = this;
		if (!rest || !this.canUndo) return;
		window.clearInterval(this.#timer);
		this.current = rest.finished;
		this.rest = undefined;
		const { exercise, number } = this.current;
		this.#notify(`Set ${number} undone. ${exercise.name}, set ${setOfText(this.current)}.`);
	}

	startSet(): void {
		if (!this.rest) return;
		window.clearInterval(this.#timer);
		this.rest = undefined;
		this.#notify(`${this.current.exercise.name}, set ${setOfText(this.current)}.`);
	}

	rate(effort: EffortId): void {
		if (!this.rest) return;
		if (this.rest.isQuestionOpen) {
			this.#closeQuestion(effort);
			return;
		}
		this.rest.effort = this.rest.effort === effort ? undefined : effort;
		this.#notify();
	}

	skipQuestion(): void {
		this.#closeQuestion();
	}

	#closeQuestion(effort?: EffortId): void {
		if (!this.rest) return;
		this.rest.effort = effort;
		this.rest.isQuestionOpen = false;
		const answer = EFFORTS.find(({ id }) => id === effort);
		this.#notify(
			`${answer ? `${answer.name}, ${answer.explanation}` : "Skipped"}. Next exercise: ${this.current.exercise.name}.`,
		);
	}

	change(field: Field, value: number): void {
		const allowed = clamp(field, value);
		this.current = { ...this.current, [field]: allowed };
		this.#notify(spokenValue(field, allowed, this.current));
	}
}
