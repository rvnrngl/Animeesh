import { UseFetchUserInfo } from "@/hooks/UseFetchUserInfo";
import { NavBarMenu } from "./NavBarMenu";
import { UserAvatar } from "./UserAvatar";

export const AvatarComponent = () => {
  const { data: user } = UseFetchUserInfo();

  return (
    <>
      <button
        type="button"
        popovertarget="account-menu"
        aria-label="Account menu"
        className="flex-shrink-0 rounded-full ring-2 ring-transparent transition hover:ring-orange-400/60"
      >
        <UserAvatar
          username={user?.username}
          className="h-9 w-9 lg:h-10 lg:w-10"
        />
      </button>
      <NavBarMenu username={user?.username} />
    </>
  );
};
