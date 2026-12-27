import { find, onAction, paintAndKeepFocus, press, ScreenGuard, setText, toggle } from "./dom";
import { clamp, type Field, LIMITS, spokenValue, type Workout } from "./workout";
import {
	type EffortId,
	formatKg,
	isLastSet,
	numberWidth,
	repsText,
	setNumberText,
	targetText,
} from "./workout-program";

export type WatchAction =
	| "done"
	| "start"
	| "skip"
	| "undo"
	| EffortId
	| `edit-${Field}`
	| "cancel"
	| "set"
	| "less"
	| "more"
	| "normal-step"
	| "fine-step";

const FINE_STEP_KG = 0.5;
const FIELD_NAMES: Record<Field, string> = { weight: "Weight", reps: "Reps" };

/** The value is always a start value plus a whole number of steps, so it gets back to 12.5 after a stop at 0. */
interface Editor {
	field: Field;
	anchor: number;
	offset: number;
	step: number;
	/** The rest in which the editor opened. */
	rest: Workout["rest"];
}

const editorValue = ({ field, anchor, offset, step }: Editor) =>
	clamp(field, anchor + offset * step);

function moveEditor(editor: Editor, by: number): void {
	const { min, max } = LIMITS[editor.field];
	const lowest = -Math.ceil((editor.anchor - min) / editor.step);
	const highest = Math.ceil((max - editor.anchor) / editor.step);
	editor.offset = Math.min(highest, Math.max(lowest, editor.offset + by));
}

export function startWatch(
	root: HTMLElement,
	workout: Workout,
	say: (message: string) => void,
): void {
	const guard = new ScreenGuard<boolean | undefined>(undefined);
	let editor: Editor | undefined;

	function setNumber(selector: string, value: number): void {
		const text = formatKg(value);
		setText(root, selector, text);
		find(root, selector).style.setProperty("--width", String(numberWidth(text)));
	}

	function paintSet(): void {
		const { exercise, weight, reps } = workout.current;
		setText(root, "[data-exercise]", exercise.name);
		setText(root, "[data-set-number]", setNumberText(workout.current));
		setText(root, "[data-unit]", exercise.unit);
		setText(root, "[data-reps-target]", repsText(exercise));
		const target = targetText(workout.current);
		setText(root, "[data-target]", target);
		find(root, "[data-target]").style.setProperty("--characters", String(target.length));
		setNumber("[data-weight]", weight);
		setNumber("[data-reps]", reps);
	}

	function paintRest(rest: NonNullable<Workout["rest"]>): void {
		const { text, progress, isReady } = workout.restClock(rest);
		setText(root, "[data-clock]", text);
		find(root, "[data-bar]").style.width = `${progress * 100}%`;
		find(root, '[data-face="rest"]').toggleAttribute("data-is-ready", isReady);
		setText(root, "[data-start]", isReady ? "Start next set" : "Start now");
		setText(root, "[data-rated-exercise]", rest.finished.exercise.name);
		const { weight, reps } = rest.finished;
		setText(root, "[data-undo-set]", `${formatKg(weight)} kg × ${reps}`);
		toggle(root, "[data-undo]", workout.canUndo);
		find(root, '[data-face="rest"]').toggleAttribute("data-can-undo", workout.canUndo);

		const followsLastSet = isLastSet(rest.finished);
		toggle(root, "[data-question]", rest.isQuestionOpen);
		toggle(root, "[data-next]", !rest.isQuestionOpen);
		toggle(root, "[data-ready]", isReady);
		toggle(root, "[data-next-set]", !followsLastSet);
		toggle(root, "[data-next-exercise]", followsLastSet);
		toggle(root, '[data-small-effort]:not([data-act="limit"])', followsLastSet);
		press(root, "[data-small-effort]", ({ dataset }) => dataset.act === rest.effort);
	}

	function paintEditor(state: Editor): void {
		const { exercise } = workout.current;
		find(root, '[data-face="editor"]').setAttribute("aria-label", `Change the ${state.field}`);
		setNumber("[data-editor-value]", editorValue(state));
		setText(root, "[data-editor-unit]", state.field === "weight" ? exercise.unit : "reps");
		setText(root, "[data-normal-step]", `${formatKg(exercise.stepKg)} kg`);
		setText(root, "[data-fine-step]", `${formatKg(FINE_STEP_KG)} kg`);
		toggle(root, "[data-steps]", state.field === "weight");
		press(root, '[data-act="normal-step"]', () => state.step !== FINE_STEP_KG);
		press(root, '[data-act="fine-step"]', () => state.step === FINE_STEP_KG);
	}

	function paint(nextFocus?: HTMLElement): void {
		const { rest } = workout;
		if (editor && editor.rest !== rest) editor = undefined;
		guard.show(rest?.isQuestionOpen);
		const face = editor ? "editor" : rest ? "rest" : "set";
		paintAndKeepFocus(
			root,
			() => {
				toggle(root, "[data-face]", (element) => element.dataset.face === face);
				paintSet();
				if (rest) paintRest(rest);
				if (editor) paintEditor(editor);
			},
			nextFocus,
		);
	}

	const spokenEditorValue = (state: Editor) =>
		spokenValue(state.field, editorValue(state), workout.current);

	function openEditor(field: Field): void {
		const { current, rest } = workout;
		const step = field === "weight" ? current.exercise.stepKg : 1;
		editor = { field, anchor: current[field], offset: 0, step, rest };
		paint();
		say(`${FIELD_NAMES[field]}, ${spokenEditorValue(editor)}`);
	}

	function closeEditor({ field, rest }: Editor): void {
		editor = undefined;
		paint(find(root, `[data-face="${rest ? "rest" : "set"}"] [data-act="edit-${field}"]`));
	}

	function saveEditor(state: Editor): void {
		workout.change(state.field, editorValue(state));
		closeEditor(state);
	}

	function step(state: Editor, by: number): void {
		moveEditor(state, by);
		paint();
		say(spokenEditorValue(state));
	}

	function setStep(state: Editor, step: number): void {
		editor = { ...state, anchor: editorValue(state), offset: 0, step };
		paint();
	}

	const inEditor = (action: (state: Editor) => void) => () => {
		if (editor) action(editor);
	};

	/* Only after the last set, as in the app. */
	const guarded = (action: () => void) => () => {
		const followsLastSet = workout.rest && isLastSet(workout.rest.finished);
		if (!followsLastSet || guard.acceptsInput()) action();
	};

	const actions: Record<WatchAction, () => void> = {
		done: () => workout.finishSet(),
		start: guarded(() => workout.startSet()),
		skip: guarded(() => workout.skipQuestion()),
		undo: guarded(() => workout.undo()),
		easy: guarded(() => workout.rate("easy")),
		twoLeft: guarded(() => workout.rate("twoLeft")),
		limit: guarded(() => workout.rate("limit")),
		"edit-weight": () => openEditor("weight"),
		"edit-reps": () => openEditor("reps"),
		cancel: inEditor(closeEditor),
		set: inEditor(saveEditor),
		less: inEditor((state) => step(state, -1)),
		more: inEditor((state) => step(state, 1)),
		"normal-step": inEditor((state) => setStep(state, workout.current.exercise.stepKg)),
		"fine-step": inEditor((state) => setStep(state, FINE_STEP_KG)),
	};
	onAction(root, actions);

	root.addEventListener("keydown", ({ key }) => {
		if (key === "Escape" && editor) closeEditor(editor);
	});

	workout.subscribe(() => paint());
}
