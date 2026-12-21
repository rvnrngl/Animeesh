import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

import { endSession } from "@/utils/session";

export const useLogOut = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return () => {
    navigate("/");
    endSession();
    queryClient.removeQueries({ queryKey: ["user"] });
  };
};
