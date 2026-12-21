import { userService } from "@/services/userService";
import { checkMessage } from "@/utils/checkMessage";

export const removeToWatchlist = async (animeID) => {
  const { data } = await userService.put("/watch-list/remove", {
    userID: window.localStorage.getItem("userID"),
    animeID,
  });

  return checkMessage(data, /removed|not found in/i);
};
