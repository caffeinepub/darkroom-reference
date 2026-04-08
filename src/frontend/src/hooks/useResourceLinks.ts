import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { ResourceLinks } from "../types";

export function useResourceLinks() {
  const { actor, isFetching } = useActor(createActor);

  return useQuery<ResourceLinks>({
    queryKey: ["resourceLinks"],
    queryFn: async () => {
      if (!actor) return { microsoftFormsUrl: "", cheqroomUrl: "" };
      return actor.getResourceLinks() as Promise<ResourceLinks>;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpdateResourceLinks() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      microsoftFormsUrl,
      cheqroomUrl,
    }: {
      microsoftFormsUrl: string;
      cheqroomUrl: string;
    }) => {
      if (!actor) throw new Error("Actor not available");
      await actor.setMicrosoftFormsUrl(microsoftFormsUrl);
      await actor.setCheqroomUrl(cheqroomUrl);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["resourceLinks"] });
    },
  });
}
