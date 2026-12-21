import { FaBookmark, FaCalendarAlt } from "react-icons/fa";

import { UserAvatar } from "./UserAvatar";

// the server saves the date as month-day-year
const formatJoinDate = (joinDate) => {
  const [month, day, year] = joinDate.split("-");
  return new Date(year, month - 1, day).toLocaleDateString("en", {
    month: "long",
    year: "numeric",
  });
};

export const UserCard = ({ user }) => {
  const { username, joinDate, watchList } = user;

  return (
    <header className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-gradient-to-br from-orange-500/30 via-zinc-900 to-zinc-900">
      {watchList[0]?.image && (
        <img
          src={watchList[0].image}
          alt=""
          className="absolute inset-0 h-full w-full scale-110 object-cover opacity-40 blur-2xl"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 to-zinc-950/20" />
      <div className="relative flex flex-col items-center gap-5 p-6 text-center sm:flex-row sm:p-8 sm:text-left">
        <UserAvatar
          username={username}
          className="h-24 w-24 text-4xl ring-4 ring-zinc-950/60 lg:h-28 lg:w-28 lg:text-5xl"
        />
        <div className="min-w-0 max-w-full">
          <h1 className="truncate text-3xl font-extrabold tracking-tight text-white lg:text-4xl">
            {username}
          </h1>
          <ul className="mt-3 flex flex-wrap justify-center gap-2 text-sm text-zinc-200 sm:justify-start">
            <li className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5">
              <FaCalendarAlt className="text-orange-400" />
              Joined {formatJoinDate(joinDate)}
            </li>
            <li className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5">
              <FaBookmark className="text-orange-400" />
              {watchList.length} of 10 saved
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
};
