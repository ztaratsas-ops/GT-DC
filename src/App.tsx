import { HashRouter, NavLink, Navigate, Route, Routes } from "react-router-dom";
import { NowScreen } from "./screens/NowScreen";
import { ListScreen } from "./screens/ListScreen";
import { MapScreen } from "./screens/MapScreen";

const TABS = [
  { to: "/now", label: "Now", glyph: "▸" },
  { to: "/list", label: "List", glyph: "☰" },
  { to: "/map", label: "Map", glyph: "◉" },
];

export default function App() {
  return (
    <HashRouter>
      <div className="flex h-dvh flex-col bg-board text-chalk">
        <main className="min-h-0 flex-1 overflow-y-auto pb-4">
          <Routes>
            <Route path="/" element={<Navigate to="/now" replace />} />
            <Route path="/now" element={<NowScreen />} />
            <Route path="/list" element={<ListScreen />} />
            <Route path="/map" element={<MapScreen />} />
            <Route path="*" element={<Navigate to="/now" replace />} />
          </Routes>
        </main>
        <nav
          aria-label="Main"
          className="border-t border-edge bg-panel pb-[env(safe-area-inset-bottom)]"
        >
          <div className="mx-auto flex max-w-lg">
            {TABS.map((t) => (
              <NavLink
                key={t.to}
                to={t.to}
                className={({ isActive }) =>
                  `flex flex-1 flex-col items-center gap-0.5 py-2.5 font-mono text-[11px] uppercase tracking-[0.2em] ${
                    isActive
                      ? "led border-t-2 border-amber -mt-px"
                      : "text-chalk-dim hover:text-chalk"
                  }`
                }
              >
                <span aria-hidden="true" className="text-base leading-none">
                  {t.glyph}
                </span>
                {t.label}
              </NavLink>
            ))}
          </div>
        </nav>
      </div>
    </HashRouter>
  );
}
