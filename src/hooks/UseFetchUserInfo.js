import { useQuery } from "@tanstack/react-query";

import { userService } from "@/services/userService";

// the logged-in user: { username, joinDate, watchList }
export const UseFetchUserInfo = () => {
  const userID = window.localStorage.getItem("userID");

  return useQuery({
    queryKey: ["user", userID],
    queryFn: async () => {
      const { data } = await userService.get(`/user/${userID}`);
      if (!data?.username) {
        throw new Error(data?.message ?? "Could not load your account.");
      }
      return data;
    },
    enabled: Boolean(userID),
  });
};
