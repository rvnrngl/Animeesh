import { userService } from "@/services/userService";
import { checkMessage } from "@/utils/checkMessage";

const send = async (method, url, body) => {
  const { data } = await userService.request({ method, url, data: body });
  return checkMessage(data, /success/i);
};

const getUserID = () => window.localStorage.getItem("userID");

export const logIn = ({ username, password }) =>
  send("post", "/auth/login", { username, password });

export const register = ({ username, password }) =>
  send("post", "/auth/register", { username, password });

export const updateUsername = ({ newUsername }) =>
  send("put", "/user/update/username", { userID: getUserID(), newUsername });

export const updatePassword = ({ currentPassword, newPassword }) =>
  send("put", "/user/update/password", {
    userID: getUserID(),
    currentPassword,
    newPassword,
  });

export const deleteUser = () => send("delete", `/user/${getUserID()}`);
