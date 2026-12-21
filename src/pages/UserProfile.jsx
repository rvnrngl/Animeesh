import { useMutation, useQueryClient } from "@tanstack/react-query";
import { BiLock, BiUser } from "react-icons/bi";
import { useOutletContext } from "react-router-dom";

import { DeleteUserComponent } from "@/components/DeleteUserComponent";
import { FormButton, FormField, FormMessage } from "@/components/FormField";
import { updatePassword, updateUsername } from "@/features/account";

const RULE = {
  pattern: "[A-Za-z0-9].{4,}",
  title: "At least 5 characters, starting with a letter or number",
  hint: "At least 5 characters, starting with a letter or number.",
};

export const UserProfile = () => {
  const { username } = useOutletContext();

  return (
    <div className="space-y-6">
      <div className="grid items-start gap-6 md:grid-cols-2">
        <SettingsForm
          title="Username"
          description="This is the name you log in with."
          button="Save username"
          onSave={updateUsername}
        >
          <FormField
            label="New username"
            name="newUsername"
            icon={BiUser}
            placeholder={username}
            autoComplete="off"
            {...RULE}
          />
        </SettingsForm>
        <SettingsForm
          title="Password"
          description="Enter your current password to choose a new one."
          button="Save password"
          onSave={updatePassword}
        >
          <FormField
            label="Current password"
            name="currentPassword"
            type="password"
            icon={BiLock}
            autoComplete="current-password"
          />
          <FormField
            label="New password"
            name="newPassword"
            type="password"
            icon={BiLock}
            autoComplete="new-password"
            {...RULE}
          />
        </SettingsForm>
      </div>
      <DeleteUserComponent username={username} />
    </div>
  );
};

const SettingsForm = ({ title, description, button, onSave, children }) => {
  const queryClient = useQueryClient();
  const { mutate, isPending, error, data } = useMutation({
    mutationFn: onSave,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["user"] }),
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    mutate(Object.fromEntries(new FormData(form)), {
      onSuccess: () => form.reset(),
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-zinc-800 bg-zinc-900 p-5 lg:p-6"
    >
      <div>
        <h2 className="text-lg font-bold text-zinc-100">{title}</h2>
        <p className="text-sm text-zinc-400">{description}</p>
      </div>
      {children}
      {error && <FormMessage isError>{error.message}</FormMessage>}
      {data && <FormMessage>{data.message}</FormMessage>}
      <FormButton isPending={isPending}>{button}</FormButton>
    </form>
  );
};
