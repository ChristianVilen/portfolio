import {
	find,
	findAll,
	onAction,
	paintAndKeepFocus,
	press,
	ScreenGuard,
	setText,
	toggle,
} from "./dom";
import { moveFigure } from "./stick-figure";
import { type Field, LIMITS, type Workout } from "./workout";
import {
	type EffortId,
	exerciseAfter,
	formatKg,
	isLastSet,
	numberWidth,
	planText,
	repRange,
	repUnit,
	setOfText,
	summaryText,
	workoutListText,
} from "./workout-program";

export type PhoneAction = "done" | "start" | "undo" | EffortId | `${"less" | "more"}-${Field}`;

/** The return value moves the figure through one rep, when a set is on the screen. */
export function startPhone(root: HTMLElement, workout: Workout): () => void {
	const lessMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
	const guard = new ScreenGuard<"set" | "rest">("set");
	let stopFigure = () => {};

	function showRep(): void {
		stopFigure();
		if (workout.rest || lessMotion.matches) return;
		const { figure } = workout.current.exercise;
		const svg = root.querySelector<SVGSVGElement>(
			`[data-face="set"] [data-figure="${figure}"] svg`,
		);
		if (svg) stopFigure = moveFigure(svg, figure);
	}

	/* With the disabled attribute, the button would lose the focus. */
	function disableAtLowest(field: Field): void {
		const isLowest = workout.current[field] <= LIMITS[field].min;
		for (const button of findAll(root, `[data-act="less-${field}"]`)) {
			button.setAttribute("aria-disabled", String(isLowest));
		}
	}

	function paintSet(): void {
		const { exercise, number, weight, reps } = workout.current;
		const next = exerciseAfter(exercise);
		setText(root, "[data-exercise]", exercise.name);
		setText(root, "[data-exercise-count]", workoutListText(exercise));
		setText(root, "[data-set-number]", `Set ${setOfText(workout.current)}`);
		setText(root, "[data-last-time]", exercise.lastTime);
		setText(root, "[data-weight]", formatKg(weight));
		for (const line of findAll(root, "[data-weight-line]")) {
			line.style.setProperty("--width", String(numberWidth(formatKg(weight))));
			line.style.setProperty("--characters", String(exercise.phoneUnit.length));
		}
		setText(root, "[data-unit]", exercise.phoneUnit);
		setText(root, "[data-reps]", reps);
		setText(root, "[data-reps-unit]", repUnit(reps));
		disableAtLowest("weight");
		disableAtLowest("reps");
		setText(root, "[data-up-next]", `Up next: ${next.name}`);
		setText(root, "[data-up-next-plan]", summaryText(next));
		setText(root, "[data-then]", `Then: ${next.name}`);
		toggle(root, "[data-figure]", ({ dataset }) => dataset.figure === exercise.figure);
		for (const [index, segment] of findAll(root, "[data-segment]").entries()) {
			segment.dataset.segment =
				index + 1 < number ? "done" : index + 1 === number ? "current" : "later";
		}
	}

	function paintRest(rest: NonNullable<Workout["rest"]>): void {
		const { current } = workout;
		const { exercise, number } = rest.finished;
		const { text, progress, isReady } = workout.restClock(rest);
		const followsLastSet = isLastSet(rest.finished);
		setText(root, "[data-clock]", text);
		find(root, "[data-bar]").style.width = `${progress * 100}%`;
		find(root, '[data-face="rest"]').toggleAttribute("data-is-ready", isReady);
		setText(root, "[data-rest-state]", isReady ? "Ready" : "Rest");
		toggle(root, "[data-rest-info]", !workout.canUndo);
		toggle(root, "[data-undo]", workout.canUndo);
		setText(root, "[data-done-set]", `Set ${number} done`);
		setText(root, "[data-start]", isReady ? "Start next set" : "Start now");
		setText(
			root,
			"[data-finished-set]",
			followsLastSet
				? `${exercise.name}: how hard was the last set?`
				: `${exercise.name}, set ${number}`,
		);
		find(root, "[data-efforts]").toggleAttribute("data-is-last-set", followsLastSet);
		toggle(root, '[data-effort]:not([data-act="limit"])', followsLastSet);
		press(root, "[data-effort]", ({ dataset }) => dataset.act === rest.effort);
		setText(
			root,
			"[data-next-set]",
			followsLastSet ? "Set up next" : `Next: set ${setOfText(current)}`,
		);
		setText(
			root,
			"[data-plan]",
			followsLastSet ? planText(current.exercise) : `× ${repRange(current.exercise)}`,
		);
	}

	function paint(): void {
		const { rest } = workout;
		const face = rest ? "rest" : "set";
		paintAndKeepFocus(root, () => {
			toggle(root, "[data-face]", ({ dataset }) => dataset.face === face);
			paintSet();
			if (rest) paintRest(rest);
		});
		if (guard.show(face)) showRep();
	}

	const guarded = (action: () => void) => () => {
		if (guard.acceptsInput()) action();
	};

	const step = (field: Field, direction: 1 | -1) => () => {
		const { current } = workout;
		const size = field === "weight" ? current.exercise.stepKg : 1;
		workout.change(field, current[field] + direction * size);
	};

	const actions: Record<PhoneAction, () => void> = {
		done: guarded(() => workout.finishSet()),
		start: guarded(() => workout.startSet()),
		undo: guarded(() => workout.undo()),
		easy: guarded(() => workout.rate("easy")),
		twoLeft: guarded(() => workout.rate("twoLeft")),
		limit: guarded(() => workout.rate("limit")),
		"less-weight": step("weight", -1),
		"more-weight": step("weight", 1),
		"less-reps": step("reps", -1),
		"more-reps": step("reps", 1),
	};
	onAction(root, actions);

	workout.subscribe(paint);
	return showRep;
}
