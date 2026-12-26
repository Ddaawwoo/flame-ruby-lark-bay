import { useEffect, useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { shelves, type Tile } from "@/data/shelf";

type Focus = { row: number; col: number };

function pad(n: number) {
  return n.toString().padStart(2, "0");
}

function Clock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const tick = () => setNow(new Date());
    const delay = 60_000 - (Date.now() % 60_000);
    let interval = 0;
    const start = window.setTimeout(() => {
      tick();
      interval = window.setInterval(tick, 60_000);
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
    month: "long",
  });
  return (
    <div>
      <p className="text-5xl font-medium tracking-tight tabular-nums sm:text-6xl">{time}</p>
      <p className="mt-1 text-muted capitalize">{date}</p>
    </div>
  );
}

function OpenCard({ tile, onClose }: { tile: Tile; onClose: () => void }) {
  const Icon = tile.icon;
  return (
    <div className="w-full max-w-md rounded-3xl bg-surface p-8 ring-1 ring-white/10">
      <div className="mb-6 flex items-start justify-between">
        <div className="flex size-16 items-center justify-center rounded-2xl bg-surface-2">
          <Icon className="size-8" strokeWidth={1.4} />
        </div>
        <button
          type="button"
          aria-label="Zavřít"
          onClick={onClose}
          className="rounded-full bg-surface-2 p-2"
        >
          <X className="size-4" />
        </button>
      </div>
      <h3 className="text-2xl font-medium">{tile.title}</h3>
      <p className="mt-2 text-muted">{tile.blurb}</p>
      <p className="mt-6 text-sm text-accent">
        V prohlížeči se aplikace nespouští — tohle je náhled launcheru.
      </p>
    </div>
  );
}

export function HomeScreen() {
  const [focus, setFocus] = useState<Focus>({ row: 0, col: 0 });
  const [open, setOpen] = useState<Tile | null>(null);
  const [query, setQuery] = useState("");
  const [searching, setSearching] = useState(false);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return shelves;
    return shelves
      .map((shelf) => ({
        ...shelf,
        tiles: shelf.tiles.filter((t) => t.title.toLowerCase().includes(q)),
      }))
      .filter((shelf) => shelf.tiles.length > 0);
  }, [query]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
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
        setFocus({ row: focus.row, col: Math.min(row.tiles.length - 1, focus.col + 1) });
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setFocus({ row: focus.row, col: Math.max(0, focus.col - 1) });
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        const next = Math.min(visible.length - 1, focus.row + 1);
        const max = visible[next].tiles.length - 1;
        setFocus({ row: next, col: Math.min(focus.col, max) });
        setSearching(false);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (focus.row === 0) {
          setSearching(true);
          return;
        }
        const next = focus.row - 1;
        const max = visible[next].tiles.length - 1;
        setFocus({ row: next, col: Math.min(focus.col, max) });
      } else if (e.key === "Enter") {
        e.preventDefault();
        const tile = row.tiles[focus.col];
        if (tile) setOpen(tile);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [focus, open, searching, visible]);

  useEffect(() => {
    if (focus.row >= visible.length) {
      setFocus({ row: 0, col: 0 });
    }
  }, [visible, focus.row]);

  return (
    <main className="relative min-h-full overflow-hidden bg-bg text-fg">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(142,200,255,0.08),transparent_55%)]" />

      <header className="relative flex items-end justify-between px-8 pt-8 pb-4 sm:px-12">
        <div>
          <Clock />
        </div>
        <div className="flex items-center gap-3">
          <label
            className={`flex items-center gap-2 rounded-full bg-surface px-4 py-2 ring-1 ${
              searching ? "ring-accent" : "ring-transparent"
            }`}
          >
            <Search className="size-4 text-muted" />
            <input
              value={query}
              onFocus={() => setSearching(true)}
              onChange={(e) => {
                setQuery(e.target.value);
                setFocus({ row: 0, col: 0 });
              }}
              placeholder="Hledat"
              className="w-28 bg-transparent text-sm outline-none placeholder:text-muted sm:w-40"
              aria-label="Hledat"
            />
          </label>
        </div>
      </header>

      <div className="relative flex flex-col gap-8 pb-16">
        {visible.length === 0 && (
          <p className="px-8 text-muted sm:px-12">Nic nenalezeno.</p>
        )}
        {visible.map((shelf, row) => (
          <section key={shelf.id}>
            <h2 className="px-8 pb-3 text-sm font-medium tracking-wide text-muted sm:px-12">
              {shelf.title}
            </h2>
            <div className="flex gap-4 overflow-x-auto px-8 pb-2 sm:px-12">
              {shelf.tiles.map((tile, col) => {
                const focused = !open && focus.row === row && focus.col === col;
                const Icon = tile.icon;
                return (
                  <button
                    key={tile.id}
                    type="button"
                    onMouseEnter={() => setFocus({ row, col })}
                    onClick={() => setOpen(tile)}
                    className={`tile group flex w-36 shrink-0 flex-col items-center gap-3 text-left sm:w-44 ${
                      focused ? "z-10" : ""
                    }`}
                  >
                    <span
                      className={`tile-scale flex aspect-square w-full items-center justify-center rounded-2xl bg-surface transition duration-200 ${
                        focused
                          ? "scale-110 bg-surface-2 shadow-[0_18px_40px_rgba(0,0,0,0.45)] ring-2 ring-fg"
                          : "ring-1 ring-white/5"
                      }`}
                    >
                      <Icon className="size-10 text-fg" strokeWidth={1.4} />
                    </span>
                    <span
                      className={`text-sm ${focused ? "text-fg" : "text-muted"}`}
                    >
                      {tile.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      <p className="pointer-events-none absolute bottom-4 left-0 right-0 text-center text-xs text-muted">
        Šipky pohybují focusem · Enter otevře · Esc zavře
      </p>

      {open && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-bg/80 p-6 backdrop-blur-md">
          <OpenCard tile={open} onClose={() => setOpen(null)} />
        </div>
      )}
    </main>
  );
}
