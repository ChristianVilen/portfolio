import { setText } from "./dom";

/* Each curtain is a wavy lower edge with one thin ray above it for each column of the canvas. */

const WIDTH = 640;
const HEIGHT = 400;
const FRAME_MS = 32;
const START_SECONDS = 8;

type Rgb = readonly [number, number, number];

/* The four colours of the dictation pill in the Mysli app, and a purple between blue and pink. The order is that of the
   spectrum, so that neighbours never mix to grey. */
const PALETTE: readonly Rgb[] = [
	[93, 228, 199],
	[123, 140, 255],
	[185, 140, 245],
	[255, 107, 139],
	[255, 164, 91],
];

const CURTAINS = [
	{ base: 0.4, wave: 0.05, tall: 0.3, hue: 0.3, seed: 91, power: 0.5, drift: 0.03 },
	{ base: 0.62, wave: 0.07, tall: 0.55, hue: 0, seed: 40, power: 1.05, drift: 0.05 },
	{ base: 0.75, wave: 0.05, tall: 0.55, hue: -0.2, seed: 160, power: 1.15, drift: -0.035 },
];

const RANDOM = Array.from({ length: 512 }, (_, index) => {
	const value = Math.sin(index * 127.1 + 3.7) * 43758.5453;
	return value - Math.floor(value);
});

function noise(x: number): number {
	const cell = Math.floor(x);
	const part = x - cell;
	const smooth = part * part * (3 - 2 * part);
	return (RANDOM[cell & 511] ?? 0) * (1 - smooth) + (RANDOM[(cell + 1) & 511] ?? 0) * smooth;
}

function paletteColor(position: number): string {
	const at = Math.min(PALETTE.length - 1.001, Math.max(0, position));
	const from = PALETTE[Math.floor(at)];
	const to = PALETTE[Math.floor(at) + 1];
	if (!from || !to) return "0 0 0";
	const part = at % 1;
	return from
		.map((value, index) => Math.round(value + ((to[index] ?? 0) - value) * part))
		.join(" ");
}

function drawCurtains(context: CanvasRenderingContext2D, time: number, maxPower: number): void {
	context.clearRect(0, 0, WIDTH, HEIGHT);
	context.globalCompositeOperation = "lighter";
	for (const { base, wave, tall, hue, seed, power, drift } of CURTAINS) {
		for (let x = 0; x < WIDTH; x++) {
			const across = x / WIDTH;
			const bent = across + 0.05 * Math.sin(across * 9 + time * 0.11 + seed);
			const slowWave = wave * Math.sin(bent * 7.5 + seed + time * drift);
			const fastWave = wave * 0.5 * Math.sin(bent * 17 + time * 0.07);
			const bottom = HEIGHT * (base + slowWave + fastWave);

			const fine =
				0.6 * noise(bent * 58 + seed + time * drift * 3) + 0.4 * noise(bent * 140 + seed);
			const wide = noise(bent * 13 + seed * 2 - time * 0.09);
			const patch = noise(bent * 3.2 + seed * 3 + time * 0.04);
			const light = power * (0.5 + 0.5 * fine) * (0.4 + 0.6 * wide) * (0.4 + 0.6 * patch);
			/* The curve limits the brightest rays, so that the white sentence keeps a contrast of at least 3:1. */
			const strength = maxPower * (1 - Math.exp(-light / 0.5));

			const top = bottom - HEIGHT * tall * (0.5 + 0.5 * wide) * (0.75 + 0.25 * fine);
			const position = hue + across * 3.6 + 0.35 * Math.sin(time * 0.08 + across * 4);
			const low = paletteColor(position);
			const high = paletteColor(position + 0.9);
			const ray = context.createLinearGradient(0, bottom, 0, top);
			ray.addColorStop(0, `rgb(${low} / 0)`);
			ray.addColorStop(0.07, `rgb(${low} / ${strength})`);
			ray.addColorStop(0.3, `rgb(${low} / ${strength * 0.62})`);
			ray.addColorStop(0.62, `rgb(${high} / ${strength * 0.34})`);
			ray.addColorStop(1, `rgb(${high} / 0)`);
			context.fillStyle = ray;
			context.fillRect(x, top, 1, bottom - top);
		}
	}
}

const PAUSED_KEY = "aurora-paused";

/* The browser throws an error here when the visitor blocks storage. The button then works for one page only. */
function readPaused(): boolean {
	try {
		return localStorage.getItem(PAUSED_KEY) === "true";
	} catch {
		return false;
	}
}

function savePaused(isPaused: boolean): void {
	try {
		localStorage.setItem(PAUSED_KEY, String(isPaused));
	} catch {}
}

let isPaused = readPaused();
const sceneUpdates: (() => void)[] = [];

function startToggle(button: HTMLElement): void {
	const paint = () => {
		button.toggleAttribute("data-paused", isPaused);
		setText(button, "[data-aurora-label]", isPaused ? "Play the aurora" : "Pause the aurora");
	};
	paint();
	button.hidden = false;
	button.addEventListener("click", () => {
		isPaused = !isPaused;
		savePaused(isPaused);
		paint();
		for (const update of sceneUpdates) update();
	});
}

function startAurora(canvas: HTMLCanvasElement): void {
	const scene = canvas.closest<HTMLElement>("[data-aurora-scene]");
	const context = canvas.getContext("2d");
	if (!scene || !context) return;
	canvas.width = WIDTH;
	canvas.height = HEIGHT;

	const maxPower = canvas.dataset.calm === undefined ? 0.66 : 0.42;
	const lessMotion = matchMedia("(prefers-reduced-motion: reduce)");
	let isVisible = false;
	let time = START_SECONDS;
	let lastFrame = 0;
	let request = 0;

	function tick(now: number): void {
		request = requestAnimationFrame(tick);
		if (!context || now - lastFrame < FRAME_MS) return;
		time += Math.min(now - lastFrame, 100) / 1000;
		lastFrame = now;
		drawCurtains(context, time, maxPower);
	}

	function update(): void {
		const isRunning = isVisible && !isPaused && !lessMotion.matches;
		scene?.toggleAttribute("data-aurora-running", isRunning);
		cancelAnimationFrame(request);
		if (isRunning) request = requestAnimationFrame(tick);
	}

	drawCurtains(context, time, maxPower);
	sceneUpdates.push(update);
	lessMotion.addEventListener("change", update);
	// A scene that only touches the edge of the window counts as visible without the margin.
	new IntersectionObserver(
		(entries) => {
			isVisible = entries.at(-1)?.isIntersecting ?? false;
			update();
		},
		{ rootMargin: "-1px" },
	).observe(scene);
}

for (const canvas of document.querySelectorAll<HTMLCanvasElement>("canvas[data-aurora]")) {
	startAurora(canvas);
}
for (const button of document.querySelectorAll<HTMLElement>("[data-aurora-toggle]")) {
	startToggle(button);
}
