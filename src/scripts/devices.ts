import { find, setText } from "./dom";
import { startPhone } from "./phone";
import { startWatch } from "./watch";
import { Workout } from "./workout";

/* The CSS of Devices.astro plays the opening move, so that it also works before this script runs. */
function controlOpening(root: HTMLElement): Promise<unknown> {
	const moves = root
		.getAnimations({ subtree: true })
		.filter((animation) => animation instanceof CSSAnimation);

	const skipDelay = () => {
		for (const move of moves) {
			const delay = move.effect?.getTiming().delay ?? 0;
			// A move without a time was cancelled by reduced motion. A new time would start it again.
			if (move.currentTime !== null && Number(move.currentTime) < delay) move.currentTime = delay;
		}
	};

	// A button must not move under the pointer: the devices wait until the press ends.
	root.addEventListener("pointerdown", ({ target, button }) => {
		if (button !== 0 || !(target instanceof Element && target.closest("button"))) return;
		for (const move of moves) if (move.playState === "running") move.pause();
	});
	const release = () => {
		if (!moves.some(({ playState }) => playState === "paused")) return;
		skipDelay();
		for (const move of moves) if (move.playState === "paused") move.play();
	};
	window.addEventListener("pointerup", release);
	window.addEventListener("pointercancel", release);
	root.addEventListener("click", skipDelay);

	const observer = new IntersectionObserver(([entry]) => {
		if (entry?.isIntersecting) return;
		for (const move of moves) move.finish();
		observer.disconnect();
	});
	observer.observe(root);

	return Promise.allSettled(moves.map(({ finished }) => finished));
}

for (const root of document.querySelectorAll<HTMLElement>("[data-devices]")) {
	const workout = new Workout();
	const watch = find(root, "[data-watch]");
	const phone = find(root, "[data-phone]");
	const say = (message: string) => setText(root, "[data-status]", message);
	startWatch(watch, workout, say);
	const showRep = startPhone(phone, workout);
	workout.subscribe((message) => {
		if (message) say(message);
	});
	watch.inert = false;
	phone.inert = false;
	controlOpening(root).then(showRep);
}
