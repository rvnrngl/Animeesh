import { userService } from "@/services/userService";

export const updateAnimeEpisode = async (
  userID,
  animeID,
  currentEpisodeNumber,
) => {
  try {
    const { data } = await userService.put("/watch-list/update", {
      userID,
      animeID,
      currentEpisodeNumber,
    });
    console.log(data);
  } catch (error) {
    console.log(error);
  }
};
