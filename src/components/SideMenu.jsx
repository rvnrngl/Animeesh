import { useEffect } from "react";
import { CgClose } from "react-icons/cg";
import {
  FaBookmark,
  FaBroadcastTower,
  FaCalendarAlt,
  FaCalendarDay,
  FaChartLine,
  FaClock,
  FaFire,
  FaHome,
  FaSignInAlt,
  FaStar,
  FaThLarge,
  FaUser,
} from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";

import { cn } from "@/lib/utils";
import { Logo } from "./Logo";

const LINKS = [
  { label: "Home", to: "/", icon: FaHome },
  { label: "Trending", to: "/trending/page/1", icon: FaChartLine },
  { label: "Recent", to: "/recent/page/1", icon: FaClock },
  { label: "Popular", to: "/popular/page/1", icon: FaFire },
  { label: "Top rated", to: "/top-rated/page/1", icon: FaStar },
  { label: "Top airing", to: "/airing/page/1", icon: FaBroadcastTower },
  { label: "Upcoming", to: "/upcoming/page/1", icon: FaCalendarAlt },
  { label: "Schedule", to: "/schedule", icon: FaCalendarDay },
  { label: "Genres", to: "/genres", icon: FaThLarge },
];
const WATCH_LIST = {
  label: "Watchlist",
  to: "/user/watch-list",
  icon: FaBookmark,
};
const PROFILE = { label: "Profile", to: "/user/profile", icon: FaUser };
const LOG_IN = { label: "Log in", to: "/auth", icon: FaSignInAlt };

export const SideMenu = ({ isLoggedIn, onClose }) => {
  const { pathname } = useLocation();

  useEffect(() => {
    const handleKeyDown = (event) => event.key === "Escape" && onClose();
    document.body.classList.add("overflow-hidden");
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.classList.remove("overflow-hidden");
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  const renderLink = ({ label, to, icon: Icon }) => {
    // "/recent/page/1" stays active on every page of that list
    const isActive = pathname.replace(/\d+$/, "") === to.replace(/\d+$/, "");
    return (
      <Link
        key={label}
        to={to}
        onClick={onClose}
        aria-current={isActive ? "page" : undefined}
        className={cn(
          "flex items-center gap-3 rounded-lg border-r-4 border-transparent px-4 py-3 font-semibold text-zinc-200 hover:bg-zinc-900",
          isActive &&
            "border-orange-400 bg-orange-400/10 text-orange-400 hover:bg-orange-400/10",
        )}
      >
        <Icon />
        {label}
      </Link>
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="fixed inset-0"
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-zinc-950/70 backdrop-blur-md animate-in fade-in duration-200"
      />
      <div className="absolute inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col border-r border-zinc-800 bg-zinc-950 animate-in slide-in-from-left duration-200">
        <div className="flex h-14 items-center justify-between border-b border-zinc-800 px-4 lg:h-16">
          <Link to="/" onClick={onClose}>
            <Logo className="w-32 lg:w-44" />
          </Link>
          <button
            autoFocus
            onClick={onClose}
            aria-label="Close menu"
            className="rounded-full border border-zinc-800 bg-zinc-900 p-2.5 text-zinc-200 hover:text-orange-400"
          >
            <CgClose />
          </button>
        </div>
        <div className="flex-1 space-y-1 overflow-y-auto p-2">
          {LINKS.map(renderLink)}
          {isLoggedIn && renderLink(WATCH_LIST)}
        </div>
        <div className="border-t border-zinc-800 p-2">
          {renderLink(isLoggedIn ? PROFILE : LOG_IN)}
        </div>
      </div>
    </div>
  );
};
