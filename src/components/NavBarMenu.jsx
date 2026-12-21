import { FaBookmark, FaSignOutAlt, FaUser } from "react-icons/fa";
import { Link } from "react-router-dom";

import { useLogOut } from "@/hooks/useLogOut";
import { UserAvatar } from "./UserAvatar";

const ITEM =
  "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors";

// native popover: the browser closes it on Escape or a click outside
export const NavBarMenu = ({ username }) => {
  const logOut = useLogOut();

  return (
    <div
      id="account-menu"
      popover="auto"
      onClick={(event) => event.currentTarget.hidePopover()}
      className="inset-auto right-4 top-16 m-0 w-60 rounded-2xl border border-zinc-800 bg-zinc-900 p-2 text-zinc-200 shadow-2xl animate-in fade-in slide-in-from-top-2 duration-200 lg:right-6 lg:top-[72px]"
    >
      <div className="mb-2 flex items-center gap-3 border-b border-zinc-800 px-3 pb-3 pt-2">
        <UserAvatar username={username} className="h-9 w-9" />
        <div className="min-w-0">
          <p className="text-xs text-zinc-400">Signed in as</p>
          <p className="truncate font-semibold text-zinc-100">
            {username ?? "…"}
          </p>
        </div>
      </div>
      <Link to="/user/profile" className={`${ITEM} hover:bg-zinc-800`}>
        <FaUser className="text-zinc-400" />
        Profile
      </Link>
      <Link to="/user/watch-list" className={`${ITEM} hover:bg-zinc-800`}>
        <FaBookmark className="text-zinc-400" />
        Watchlist
      </Link>
      <button
        type="button"
        onClick={logOut}
        className={`${ITEM} text-red-300 hover:bg-red-500/10`}
      >
        <FaSignOutAlt />
        Log out
      </button>
    </div>
  );
};
