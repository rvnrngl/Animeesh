import { Navigate, Outlet, useLocation } from "react-router-dom";

import { Skeleton } from "@/components/ui/skeleton";
import { UserCard } from "@/components/UserCard";
import { UserToolBar } from "@/components/UserToolBar";
import { UseFetchUserInfo } from "@/hooks/UseFetchUserInfo";

export const User = () => {
  const { pathname } = useLocation();
  const { data: user, error, refetch, isFetching } = UseFetchUserInfo();

  if (!window.localStorage.getItem("userID")) {
    return <Navigate to="/auth" replace state={{ from: pathname }} />;
  }

  return (
    <div className="min-h-screen w-screen bg-zinc-950">
      <div className="mx-auto max-w-5xl space-y-6 px-4 py-6 lg:px-6 lg:py-10">
        {user ? (
          <>
            <UserCard user={user} />
            <UserToolBar />
            <Outlet context={user} />
          </>
        ) : error && !isFetching ? (
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900 px-4 py-16 text-center">
            <p role="alert" className="text-zinc-300">
              {error.message}
            </p>
            <button
              type="button"
              onClick={() => refetch()}
              className="mt-4 rounded-xl bg-orange-400 px-5 py-3 text-sm font-semibold text-zinc-900 hover:bg-orange-300"
            >
              Try again
            </button>
          </div>
        ) : (
          <>
            <Skeleton className="h-44 rounded-2xl bg-zinc-900" />
            <Skeleton className="h-11 w-56 rounded-xl bg-zinc-900" />
            <Skeleton className="h-72 rounded-2xl bg-zinc-900" />
          </>
        )}
      </div>
    </div>
  );
};
