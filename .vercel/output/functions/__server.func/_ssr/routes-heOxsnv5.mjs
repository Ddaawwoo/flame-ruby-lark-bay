import { r as __toESM } from "../_runtime.mjs";
import { Wt as require_react, y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Settings, c as Music, d as Gamepad2, f as Folder, h as Clapperboard, i as ShoppingBag, l as Image, m as CloudSun, n as Tv, o as Search, p as Film, s as Radio, t as X, u as Globe } from "../_libs/lucide-react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-heOxsnv5.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var shelves = [
	{
		id: "apps",
		title: "Aplikace",
		tiles: [
			{
				id: "cinema",
				title: "Cinema",
				icon: Clapperboard,
				blurb: "Filmy a seriály ve tvé knihovně."
			},
			{
				id: "tube",
				title: "Tube",
				icon: Tv,
				blurb: "Videa a živé přenosy."
			},
			{
				id: "music",
				title: "Music",
				icon: Music,
				blurb: "Alba, rádia a fronty."
			},
			{
				id: "photos",
				title: "Photos",
				icon: Image,
				blurb: "Alba z tohoto zařízení."
			},
			{
				id: "browser",
				title: "Browser",
				icon: Globe,
				blurb: "Web na velké obrazovce."
			},
			{
				id: "games",
				title: "Games",
				icon: Gamepad2,
				blurb: "Nainstalované hry."
			},
			{
				id: "files",
				title: "Files",
				icon: Folder,
				blurb: "Úložiště a USB."
			},
			{
				id: "store",
				title: "Store",
				icon: ShoppingBag,
				blurb: "Nové aplikace."
			}
		]
	},
	{
		id: "continue",
		title: "Pokračovat",
		tiles: [
			{
				id: "night",
				title: "Noční směna",
				icon: Film,
				blurb: "Epizoda 4 · 32 min zbývá"
			},
			{
				id: "live",
				title: "Živě",
				icon: Radio,
				blurb: "Stanice Nova · právě teď"
			},
			{
				id: "album",
				title: "Afterglow",
				icon: Music,
				blurb: "Skladba 6 z 11"
			},
			{
				id: "match",
				title: "Zápas",
				icon: Tv,
				blurb: "2. poločas · pauza"
			}
		]
	},
	{
		id: "system",
		title: "Systém",
		tiles: [{
			id: "weather",
			title: "Počasí",
			icon: CloudSun,
			blurb: "Brno · jasno, 4 °C"
		}, {
			id: "settings",
			title: "Nastavení",
			icon: Settings,
			blurb: "Síť, obraz, zvuk, účty."
		}]
	}
];
function pad(n) {
	return n.toString().padStart(2, "0");
}
function Clock() {
	const [now, setNow] = (0, import_react.useState)(() => /* @__PURE__ */ new Date());
	(0, import_react.useEffect)(() => {
		const tick = () => setNow(/* @__PURE__ */ new Date());
		const delay = 6e4 - Date.now() % 6e4;
		let interval = 0;
		const start = window.setTimeout(() => {
			tick();
			interval = window.setInterval(tick, 6e4);
		}, delay);
		return () => {
			window.clearTimeout(start);
			window.clearInterval(interval);
		};
	}, []);
	const time = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
	const date = now.toLocaleDateString("cs-CZ", {
		weekday: "long",
		day: "numeric",
		month: "long"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-5xl font-medium tracking-tight tabular-nums sm:text-6xl",
		children: time
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "mt-1 text-muted capitalize",
		children: date
	})] });
}
function OpenCard({ tile, onClose }) {
	const Icon = tile.icon;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "w-full max-w-md rounded-3xl bg-surface p-8 ring-1 ring-white/10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-6 flex items-start justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex size-16 items-center justify-center rounded-2xl bg-surface-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
						className: "size-8",
						strokeWidth: 1.4
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": "Zavřít",
					onClick: onClose,
					className: "rounded-full bg-surface-2 p-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "text-2xl font-medium",
				children: tile.title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-muted",
				children: tile.blurb
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 text-sm text-accent",
				children: "V prohlížeči se aplikace nespouští — tohle je náhled launcheru."
			})
		]
	});
}
function HomeScreen() {
	const [focus, setFocus] = (0, import_react.useState)({
		row: 0,
		col: 0
	});
	const [open, setOpen] = (0, import_react.useState)(null);
	const [query, setQuery] = (0, import_react.useState)("");
	const [searching, setSearching] = (0, import_react.useState)(false);
	const visible = (0, import_react.useMemo)(() => {
		const q = query.trim().toLowerCase();
		if (!q) return shelves;
		return shelves.map((shelf) => ({
			...shelf,
			tiles: shelf.tiles.filter((t) => t.title.toLowerCase().includes(q))
		})).filter((shelf) => shelf.tiles.length > 0);
	}, [query]);
	(0, import_react.useEffect)(() => {
		const onKey = (e) => {
			if (e.key === "Escape") {
				if (open) setOpen(null);
				else if (searching) {
					setSearching(false);
					setQuery("");
				}
				return;
			}
			if (searching && e.key !== "ArrowDown") return;
			if (open) return;
			const row = visible[focus.row];
			if (!row) return;
			if (e.key === "ArrowRight") {
				e.preventDefault();
				setFocus({
					row: focus.row,
					col: Math.min(row.tiles.length - 1, focus.col + 1)
				});
			} else if (e.key === "ArrowLeft") {
				e.preventDefault();
				setFocus({
					row: focus.row,
					col: Math.max(0, focus.col - 1)
				});
			} else if (e.key === "ArrowDown") {
				e.preventDefault();
				const next = Math.min(visible.length - 1, focus.row + 1);
				const max = visible[next].tiles.length - 1;
				setFocus({
					row: next,
					col: Math.min(focus.col, max)
				});
				setSearching(false);
			} else if (e.key === "ArrowUp") {
				e.preventDefault();
				if (focus.row === 0) {
					setSearching(true);
					return;
				}
				const next = focus.row - 1;
				const max = visible[next].tiles.length - 1;
				setFocus({
					row: next,
					col: Math.min(focus.col, max)
				});
			} else if (e.key === "Enter") {
				e.preventDefault();
				const tile = row.tiles[focus.col];
				if (tile) setOpen(tile);
			}
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [
		focus,
		open,
		searching,
		visible
	]);
	(0, import_react.useEffect)(() => {
		if (focus.row >= visible.length) setFocus({
			row: 0,
			col: 0
		});
	}, [visible, focus.row]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "relative min-h-full overflow-hidden bg-bg text-fg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(142,200,255,0.08),transparent_55%)]" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "relative flex items-end justify-between px-8 pt-8 pb-4 sm:px-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center gap-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: `flex items-center gap-2 rounded-full bg-surface px-4 py-2 ring-1 ${searching ? "ring-accent" : "ring-transparent"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "size-4 text-muted" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: query,
							onFocus: () => setSearching(true),
							onChange: (e) => {
								setQuery(e.target.value);
								setFocus({
									row: 0,
									col: 0
								});
							},
							placeholder: "Hledat",
							className: "w-28 bg-transparent text-sm outline-none placeholder:text-muted sm:w-40",
							"aria-label": "Hledat"
						})]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative flex flex-col gap-8 pb-16",
				children: [visible.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "px-8 text-muted sm:px-12",
					children: "Nic nenalezeno."
				}), visible.map((shelf, row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "px-8 pb-3 text-sm font-medium tracking-wide text-muted sm:px-12",
					children: shelf.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex gap-4 overflow-x-auto px-8 pb-2 sm:px-12",
					children: shelf.tiles.map((tile, col) => {
						const focused = !open && focus.row === row && focus.col === col;
						const Icon = tile.icon;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onMouseEnter: () => setFocus({
								row,
								col
							}),
							onClick: () => setOpen(tile),
							className: `tile group flex w-36 shrink-0 flex-col items-center gap-3 text-left sm:w-44 ${focused ? "z-10" : ""}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `tile-scale flex aspect-square w-full items-center justify-center rounded-2xl bg-surface transition duration-200 ${focused ? "scale-110 bg-surface-2 shadow-[0_18px_40px_rgba(0,0,0,0.45)] ring-2 ring-fg" : "ring-1 ring-white/5"}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
									className: "size-10 text-fg",
									strokeWidth: 1.4
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `text-sm ${focused ? "text-fg" : "text-muted"}`,
								children: tile.title
							})]
						}, tile.id);
					})
				})] }, shelf.id))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "pointer-events-none absolute bottom-4 left-0 right-0 text-center text-xs text-muted",
				children: "Šipky pohybují focusem · Enter otevře · Esc zavře"
			}),
			open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 z-20 flex items-center justify-center bg-bg/80 p-6 backdrop-blur-md",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OpenCard, {
					tile: open,
					onClose: () => setOpen(null)
				})
			})
		]
	});
}
var SplitComponent = HomeScreen;
export { SplitComponent as component };
