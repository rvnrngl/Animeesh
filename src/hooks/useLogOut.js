import { useQueryClient } from "@tanstack/react-query";
import { useCookies } from "react-cookie";
import { useNavigate } from "react-router-dom";

export const useLogOut = () => {
  const removeCookie = useCookies(["access-token"])[2];
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return () => {
    navigate("/");
    removeCookie("access-token", { path: "/" });
    window.localStorage.removeItem("userID");
    window.localStorage.removeItem("userName");
    queryClient.removeQueries({ queryKey: ["user"] });
  };
};
