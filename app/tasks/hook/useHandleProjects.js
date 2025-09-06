import { useQuery } from "@tanstack/react-query";
import { getUserProjects } from "../action/getProjects";

const useHandleProject = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["user-projects"],
    queryFn: async () => {
      return await getUserProjects();
    },
    keepPreviousData: true,
  });

  return { data, isLoading, isError };
};

export default useHandleProject;
