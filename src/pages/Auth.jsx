import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useCookies } from "react-cookie";
import { BiLock, BiUser } from "react-icons/bi";
import { Link, useLocation, useNavigate } from "react-router-dom";

import { fetchTrending } from "@/api/apiRequests";
import { FormButton, FormField, FormMessage } from "@/components/FormField";
import { Logo } from "@/components/Logo";
import { logIn, register } from "@/features/account";
import { cn } from "@/lib/utils";

const MODES = [
  { key: "login", label: "Log in" },
  { key: "register", label: "Register" },
];

export const Auth = () => {
  const [mode, setMode] = useState("login");
  const [newUsername, setNewUsername] = useState("");

  return (
    <div className="grid min-h-screen bg-zinc-950 text-zinc-100 lg:grid-cols-[minmax(0,1fr)_520px]">
      <PosterWall />
      <main className="relative flex items-center justify-center overflow-hidden border-zinc-800 px-4 py-10 sm:px-10 lg:border-l">
        <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-orange-500/20 blur-3xl" />
        <div className="relative w-full max-w-sm space-y-6">
          <Link to="/" className="mx-auto block w-52">
            <Logo className="w-full" />
          </Link>
          <div className="text-center">
            <h1 className="text-2xl font-bold">
              {mode === "login" ? "Welcome back" : "Create your account"}
            </h1>
            <p className="mt-1 text-sm text-zinc-400">
              {mode === "login"
                ? "Log in to see your watch list."
                : "Save the anime you want to watch."}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-1 rounded-xl bg-zinc-900 p-1">
            {MODES.map(({ key, label }) => (
              <button
                key={key}
                type="button"
                onClick={() => setMode(key)}
                aria-pressed={mode === key}
                className={cn(
                  "rounded-lg py-2 text-sm font-semibold text-zinc-400 transition-colors hover:text-zinc-100",
                  mode === key && "bg-zinc-700 text-white",
                )}
              >
                {label}
              </button>
            ))}
          </div>
          {/* the key clears the passwords and messages when switching */}
          <AuthForm
            key={mode}
            isLogin={mode === "login"}
            newUsername={newUsername}
            onRegistered={(username) => {
              setNewUsername(username);
              setMode("login");
            }}
          />
        </div>
      </main>
    </div>
  );
};

const AuthForm = ({ isLogin, newUsername, onRegistered }) => {
  const setCookie = useCookies(["access-token"])[1];
  const navigate = useNavigate();
  const { state } = useLocation();

  const { mutate, isPending, error } = useMutation({
    mutationFn: async (values) => {
      if (isLogin) return logIn(values);
      if (values.password !== values.confirmPassword) {
        throw new Error("The passwords don't match.");
      }
      return register(values);
    },
    onSuccess: (data, values) => {
      if (!isLogin) return onRegistered(values.username);

      setCookie("access-token", data.token, { path: "/" });
      window.localStorage.setItem("userID", data.userID);
      window.localStorage.setItem("userName", data.username);
      if (state?.from) navigate(state.from, { replace: true });
      // idx is 0 when the site was opened on this page
      else if (window.history.state?.idx > 0) navigate(-1);
      else navigate("/");
    },
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    mutate(Object.fromEntries(new FormData(event.currentTarget)));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {isLogin && newUsername && !error && (
        <FormMessage>Account created. You can log in now.</FormMessage>
      )}
      {error && <FormMessage isError>{error.message}</FormMessage>}
      <FormField
        label="Username"
        name="username"
        icon={BiUser}
        defaultValue={isLogin ? newUsername : ""}
        placeholder="Enter your username"
        autoComplete="username"
      />
      <FormField
        label="Password"
        name="password"
        type="password"
        icon={BiLock}
        placeholder="Enter your password"
        autoComplete={isLogin ? "current-password" : "new-password"}
      />
      {!isLogin && (
        <FormField
          label="Confirm password"
          name="confirmPassword"
          type="password"
          icon={BiLock}
          placeholder="Enter it again"
          autoComplete="new-password"
        />
      )}
      <FormButton isPending={isPending} className="w-full">
        {isLogin ? "Log in" : "Create account"}
      </FormButton>
    </form>
  );
};

// decoration on large screens, stays a plain panel when AniList fails
const PosterWall = () => {
  const { data } = useQuery({ queryKey: ["trending"], queryFn: fetchTrending });

  return (
    <div className="relative hidden overflow-hidden bg-zinc-900 lg:block">
      <div className="absolute -inset-24 grid -rotate-6 grid-cols-5 content-center gap-4">
        {data?.results.map((anime) => (
          <img
            key={anime.id}
            src={anime.image}
            alt=""
            loading="lazy"
            className="aspect-[2/3] w-full rounded-xl object-cover"
          />
        ))}
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/70 to-zinc-950/40" />
      <div className="absolute inset-x-0 bottom-0 max-w-xl p-12">
        <p className="text-4xl font-extrabold leading-tight tracking-tight [text-wrap:balance]">
          Keep track of the anime you love.
        </p>
        <p className="mt-3 text-zinc-300">
          Build your watch list and see where each show streams officially.
        </p>
      </div>
    </div>
  );
};
