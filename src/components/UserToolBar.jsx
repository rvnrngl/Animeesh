import { NavLink } from "react-router-dom";

import { cn } from "@/lib/utils";

const TABS = [
  { label: "Watchlist", to: "/user/watch-list" },
  { label: "Profile", to: "/user/profile" },
];

export const UserToolBar = () => (
  <nav
    aria-label="Account"
    className="grid grid-cols-2 gap-1 rounded-xl border border-zinc-800 bg-zinc-900 p-1 sm:w-72"
  >
    {TABS.map(({ label, to }) => (
      <NavLink
        key={to}
        to={to}
        className={({ isActive }) =>
          cn(
            "rounded-lg px-4 py-2 text-center text-sm font-semibold text-zinc-400 transition-colors hover:text-zinc-100",
            isActive && "bg-orange-400 text-zinc-900 hover:text-zinc-900",
          )
        }
      >
        {label}
      </NavLink>
    ))}
  </nav>
);
