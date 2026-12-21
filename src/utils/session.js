import { Cookies } from "react-cookie";

const cookies = new Cookies();
const TOKEN = "access-token";

export const getToken = () => cookies.get(TOKEN);

export const startSession = ({ token, userID }) => {
  cookies.set(TOKEN, token, {
    path: "/",
    // without this the browser drops the token when it closes
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
    secure: window.location.protocol === "https:",
  });
  window.localStorage.setItem("userID", userID);
};

export const endSession = () => {
  cookies.remove(TOKEN, { path: "/" });
  window.localStorage.removeItem("userID");
  window.localStorage.removeItem("userName");
};
