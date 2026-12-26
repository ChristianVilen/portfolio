const prototypes = [
	["a-scenes", "A", ": Scenes"],
	["b-hands-on", "B", ": Hands-on"],
	["c-reasons", "C", ": Reasons"],
	["d-mix", "D: Mix", ""],
	["d-mix", "D: Night", "", "?mysli=night"],
];

const host = document.createElement("div");
// A shadow root keeps the styles of each prototype away from the switcher.
const root = host.attachShadow({ mode: "open" });
root.innerHTML = `
	<style>
		nav {
			position: fixed;
			bottom: 16px;
			left: 50%;
			z-index: 2147483647;
			display: flex;
			gap: 4px;
			padding: 4px;
			transform: translateX(-50%);
			border-radius: 10px;
			background: #fff;
			box-shadow: 0 0 0 1px #0003, 0 6px 24px #0004;
			font: 600 14px/1 system-ui, sans-serif;
			white-space: nowrap;
		}
		a {
			padding: 10px 12px;
			border-radius: 7px;
			color: #1a1a1a;
			text-decoration: none;
		}
		a:hover { background: #ececec; }
		a:focus-visible { outline: 2px solid #0a58ca; outline-offset: 1px; }
		a[aria-current] { background: #1a1a1a; color: #fff; }
		@media (max-width: 560px) {
			.rest { display: none; }
			a { padding: 14px; }
		}
	</style>
	<nav aria-label="Prototypes">
		${prototypes
			.map(([folder, label, rest, query = ""]) => {
				const night = new URLSearchParams(location.search).get("mysli") === "night";
				const isCurrent = location.pathname.includes(`/${folder}/`) && (folder !== "d-mix" || night === (query !== ""));
				const current = isCurrent ? ' aria-current="page"' : "";
				return `<a href="../${folder}/index.html${query}" aria-label="${label}${rest}"${current}>${label}<span class="rest">${rest}</span></a>`;
			})
			.join("")}
	</nav>`;
document.body.append(host);
