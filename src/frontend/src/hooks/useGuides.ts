// useGuides is retained for potential future use, but useAddGuide and
// useDeleteGuide have been removed — instructor guide upload is no longer
// part of the app.

import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { GuideMetadata } from "../types";

export function useGuides() {
  const { actor, isFetching } = useActor(createActor);

  return useQuery<GuideMetadata[]>({
    queryKey: ["guides"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listGuides() as Promise<GuideMetadata[]>;
    },
    enabled: !!actor && !isFetching,
  });
}
