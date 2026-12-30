import { NavLink } from "react-router";

const TABS = [
  { to: "/", label: "Today" },
  { to: "/gremlin", label: "Gremlin" },
  { to: "/log", label: "History" },
  { to: "/therapy", label: "Therapy" },
  { to: "/settings", label: "Settings" },
];

export default function BottomNav() {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 flex border-t border-border bg-surface/95 backdrop-blur"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      {TABS.map(({ to, label }) => (
        <NavLink
          key={to}
          to={to}
          end={to === "/"}
          className={({ isActive }) =>
            [
              "flex-1 py-3 text-center text-xs touch-manipulation",
              isActive ? "text-accent font-semibold" : "text-muted",
            ].join(" ")
          }
        >
          {label}
        </NavLink>
      ))}
    </nav>
  );
}
