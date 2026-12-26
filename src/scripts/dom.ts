export function findAll(root: ParentNode, selector: string): HTMLElement[] {
	const elements = [...root.querySelectorAll<HTMLElement>(selector)];
	if (elements.length === 0) throw new Error(`Missing element: ${selector}`);
	return elements;
}

export function find(root: ParentNode, selector: string): HTMLElement {
	const element = root.querySelector<HTMLElement>(selector);
	if (!element) throw new Error(`Missing element: ${selector}`);
	return element;
}

export function setText(root: ParentNode, selector: string, text: string | number): void {
	for (const element of findAll(root, selector)) element.textContent = String(text);
}

export function toggle(
	root: ParentNode,
	selector: string,
	isVisible: boolean | ((element: HTMLElement) => boolean),
): void {
	for (const element of findAll(root, selector)) {
		element.hidden = !(typeof isVisible === "function" ? isVisible(element) : isVisible);
	}
}

export function press(
	root: ParentNode,
	selector: string,
	isPressed: (button: HTMLElement) => boolean,
): void {
	for (const button of findAll(root, selector)) {
		button.setAttribute("aria-pressed", String(isPressed(button)));
	}
}

/** Calls paint. When paint hides the focused button, the focus goes to nextFocus, or else to the first visible [data-next-step] of the root. */
export function paintAndKeepFocus(
	root: HTMLElement,
	paint: () => void,
	nextFocus?: HTMLElement,
): void {
	// Chrome takes the focus away at once when the focused button itself gets hidden, so remember it before.
	const focused = document.activeElement;
	paint();
	if (!root.contains(focused) || !focused?.closest("[hidden]")) return;
	const next =
		nextFocus ?? findAll(root, "[data-next-step]").find((step) => !step.closest("[hidden]"));
	next?.focus({ preventScroll: true });
}

/** Runs the action in the data-act of each pressed button, with the focus on that button. Safari does not set the focus on a click. */
export function onAction(root: HTMLElement, actions: Record<string, () => void>): void {
	root.addEventListener("click", ({ target }) => {
		const button = target instanceof Element ? target.closest("button") : null;
		if (!button) return;
		button.focus({ preventScroll: true });
		if (button.getAttribute("aria-disabled") === "true") return;
		const { act = "" } = button.dataset;
		const run = actions[act];
		if (!run) throw new Error(`Unknown action: ${act}`);
		run();
	});

	// A held Enter key clicks again and again. It must not go on with the button that gets the focus next.
	let heldOn: EventTarget | null = null;
	root.addEventListener("keydown", (event) => {
		if (!event.repeat) heldOn = event.target;
		else if (event.key === "Enter" && event.target !== heldOn) event.preventDefault();
	});
}

const INPUT_DELAY_MS = 700;

/** A new button can appear under the finger that pressed the button before it. The second press of a double click must not reach it. */
export class ScreenGuard<Screen> {
	#screen: Screen;
	#changedAt = Number.NEGATIVE_INFINITY;

	constructor(screen: Screen) {
		this.#screen = screen;
	}

	/** The return value is true when this is not the screen from before. */
	show(screen: Screen): boolean {
		if (screen === this.#screen) return false;
		this.#screen = screen;
		this.#changedAt = performance.now();
		return true;
	}

	acceptsInput(): boolean {
		return performance.now() - this.#changedAt >= INPUT_DELAY_MS;
	}
}
