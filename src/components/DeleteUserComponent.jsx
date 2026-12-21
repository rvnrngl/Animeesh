import { useRef, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { BiUser } from "react-icons/bi";

import { deleteUser } from "@/features/account";
import { useLogOut } from "@/hooks/useLogOut";
import { FormField, FormMessage } from "./FormField";

const BUTTON =
  "rounded-xl px-5 py-3 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40";

export const DeleteUserComponent = ({ username }) => {
  const dialog = useRef(null);
  const [input, setInput] = useState("");
  const logOut = useLogOut();
  const { mutate, isPending, error } = useMutation({
    mutationFn: deleteUser,
    onSuccess: logOut,
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    if (input === username) mutate();
  };

  return (
    <section className="flex flex-col gap-4 rounded-2xl border border-red-500/30 bg-red-500/5 p-5 sm:flex-row sm:items-center sm:justify-between lg:p-6">
      <div>
        <h2 className="text-lg font-bold text-zinc-100">Delete account</h2>
        <p className="text-sm text-zinc-400">
          Removes your account and watch list. This can&apos;t be undone.
        </p>
      </div>
      <button
        type="button"
        onClick={() => dialog.current.showModal()}
        className={`${BUTTON} flex-shrink-0 border border-red-500/40 text-red-300 hover:bg-red-500/10`}
      >
        Delete account
      </button>
      <dialog
        ref={dialog}
        aria-labelledby="delete-title"
        onClose={() => setInput("")}
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-zinc-800 bg-zinc-900 p-6 text-zinc-100 shadow-2xl backdrop:bg-zinc-950/80"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <h3 id="delete-title" className="text-lg font-bold">
              Delete your account?
            </h3>
            <p className="mt-1 text-sm text-zinc-400">
              Type <strong className="text-orange-400">{username}</strong> to
              confirm.
            </p>
          </div>
          <FormField
            label="Username"
            icon={BiUser}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            autoComplete="off"
          />
          {error && <FormMessage isError>{error.message}</FormMessage>}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => dialog.current.close()}
              className={`${BUTTON} bg-zinc-800 hover:bg-zinc-700`}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={input !== username || isPending}
              className={`${BUTTON} bg-red-500 text-white hover:bg-red-600`}
            >
              {isPending ? "Deleting…" : "Delete forever"}
            </button>
          </div>
        </form>
      </dialog>
    </section>
  );
};
