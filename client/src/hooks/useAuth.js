import { useQuery } from "@tanstack/react-query";
import { api } from "../api";

const fetchMe = async () => {
  const { data } = await api.get("/auth/me");
  return data.user;
};

export function useAuth() {
  const query = useQuery({
    queryKey: ["auth", "me"],
    queryFn: fetchMe,
    staleTime: 5 * 60 * 1000,
  });

  return {
    user: query.data || null,
    isLoading: query.isLoading || query.isFetching,
    isAuthed: Boolean(query.data),
    refetch: query.refetch,
  };
}
