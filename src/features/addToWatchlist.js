import { userService } from "@/services/userService";
import { checkMessage } from "@/utils/checkMessage";

export const addToWatchlist = async ({ id, title, image }) => {
  const { data } = await userService.put("/watch-list/add", {
    userID: window.localStorage.getItem("userID"),
    animeID: id,
    title: title.english ?? title.userPreferred,
    image,
    currentEpisodeNumber: 1,
  });

  // the server refuses more than 10 anime
  return checkMessage(data, /added|already/i);
};
