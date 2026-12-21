import { useId, useState } from "react";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";

import { cn } from "@/lib/utils";

export const FormField = ({
  label,
  hint,
  icon: Icon,
  type = "text",
  ...props
}) => {
  const id = useId();
  const [isVisible, setIsVisible] = useState(false);
  const isPassword = type === "password";

  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-zinc-300">
        {label}
      </label>
      <div className="flex items-center gap-3 rounded-xl border border-zinc-700 bg-zinc-950 px-4 transition-colors focus-within:border-orange-400">
        <Icon className="flex-shrink-0 text-lg text-zinc-500" />
        <input
          id={id}
          type={isPassword && isVisible ? "text" : type}
          required
          aria-describedby={hint && `${id}-hint`}
          // the shadow covers the browser's light autofill background
          className="w-full min-w-0 bg-transparent py-3 text-zinc-100 outline-none [color-scheme:dark] placeholder:text-zinc-500 autofill:shadow-[inset_0_0_0_100px_#09090b] autofill:[-webkit-text-fill-color:#f4f4f5]"
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setIsVisible(!isVisible)}
            aria-label={isVisible ? "Hide password" : "Show password"}
            className="flex-shrink-0 text-xl text-zinc-500 hover:text-zinc-200"
          >
            {isVisible ? <AiOutlineEye /> : <AiOutlineEyeInvisible />}
          </button>
        )}
      </div>
      {hint && (
        <p id={`${id}-hint`} className="text-xs text-zinc-400">
          {hint}
        </p>
      )}
    </div>
  );
};

export const FormMessage = ({ isError, children }) => (
  <p
    role={isError ? "alert" : "status"}
    className={cn(
      "rounded-xl border px-4 py-3 text-sm",
      isError
        ? "border-red-500/30 bg-red-500/10 text-red-300"
        : "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
    )}
  >
    {children}
  </p>
);

export const FormButton = ({ isPending, className, children }) => (
  <button
    type="submit"
    disabled={isPending}
    className={cn(
      "rounded-xl bg-orange-400 px-5 py-3 text-sm font-semibold text-zinc-900 transition-colors hover:bg-orange-300 disabled:cursor-wait disabled:opacity-60",
      className,
    )}
  >
    {isPending ? "Please wait…" : children}
  </button>
);
