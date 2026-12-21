import { useState } from "react";
import { useCookies } from "react-cookie";
import { CgMenuLeft } from "react-icons/cg";
import { FaRandom } from "react-icons/fa";
import { ImSearch } from "react-icons/im";
import { Link, useNavigate } from "react-router-dom";

import { fetchRandomId } from "@/api/apiRequests";
import { AvatarComponent } from "./AvatarComponent";
import { Logo } from "./Logo";
import { Search } from "./Search";
import { SideMenu } from "./SideMenu";

const SEARCH_PAGE = "/search?keyword=%20&page=1";

const ICON_BUTTON =
  "flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-200 transition-colors hover:border-zinc-600 hover:text-orange-400 disabled:opacity-50";

export const NavBar = () => {
  const navigate = useNavigate();
  const [cookies] = useCookies(["access-token"]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isPicking, setIsPicking] = useState(false);
  const isLoggedIn = Boolean(
    cookies["access-token"] || window.localStorage.getItem("userID"),
  );

  const openRandom = async () => {
    setIsPicking(true);
    try {
      navigate(`/watch/${await fetchRandomId()}`);
    } catch (error) {
      console.error("Error fetching a random anime:", error);
    } finally {
      setIsPicking(false);
    }
  };

  return (
    <header className="sticky top-0 z-[999] w-full">
      <nav className="border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md">
        <div className="relative flex h-14 items-center gap-3 px-4 lg:h-16 lg:px-6">
          <div className="flex flex-1 items-center gap-3">
            <button
              onClick={() => setIsMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={isMenuOpen}
              className={ICON_BUTTON}
            >
              <CgMenuLeft className="text-xl" />
            </button>
            <Link to="/" className="flex-shrink-0">
              <Logo className="w-32 lg:w-44" />
            </Link>
          </div>
          <div className="hidden w-full max-w-lg items-center gap-2 lg:flex">
            <Search />
            <button
              onClick={openRandom}
              disabled={isPicking}
              aria-label="Random anime"
              title="Random anime"
              className={ICON_BUTTON}
            >
              <FaRandom />
            </button>
          </div>
          <div className="flex flex-1 items-center justify-end gap-3">
            <Link
              to={SEARCH_PAGE}
              aria-label="Search"
              className={`${ICON_BUTTON} lg:hidden`}
            >
              <ImSearch />
            </Link>
            {isLoggedIn ? (
              <AvatarComponent />
            ) : (
              <Link
                to="/auth"
                className="flex-shrink-0 rounded-lg bg-orange-400 px-4 py-2 text-sm font-semibold text-zinc-900 transition-colors hover:bg-orange-300"
              >
                Log in
              </Link>
            )}
          </div>
        </div>
      </nav>
      {isMenuOpen && (
        <SideMenu
          isLoggedIn={isLoggedIn}
          onClose={() => setIsMenuOpen(false)}
        />
      )}
    </header>
  );
};
