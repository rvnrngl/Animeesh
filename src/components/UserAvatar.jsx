import { BiSolidUser } from "react-icons/bi";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export const UserAvatar = ({ username, className }) => (
  <Avatar className={className}>
    <AvatarFallback className="bg-gradient-to-br from-orange-300 to-orange-600 font-bold uppercase text-zinc-950">
      {username?.charAt(0) ?? <BiSolidUser />}
    </AvatarFallback>
  </Avatar>
);
