import { m as useActor, n as useQuery, o as useQueryClient, p as createActor } from "./index-XRWArn71.js";
import { u as useMutation } from "./useMutation-CjkA6aQR.js";
function useResourceLinks() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["resourceLinks"],
    queryFn: async () => {
      if (!actor) return { microsoftFormsUrl: "", cheqroomUrl: "" };
      return actor.getResourceLinks();
    },
    enabled: !!actor && !isFetching
  });
}
function useUpdateResourceLinks() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      microsoftFormsUrl,
      cheqroomUrl
    }) => {
      if (!actor) throw new Error("Actor not available");
      await actor.setMicrosoftFormsUrl(microsoftFormsUrl);
      await actor.setCheqroomUrl(cheqroomUrl);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["resourceLinks"] });
    }
  });
}
export {
  useUpdateResourceLinks as a,
  useResourceLinks as u
};
