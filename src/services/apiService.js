import axios from "axios";

export const apiService = axios.create({
  baseURL: "https://graphql.anilist.co",
});
