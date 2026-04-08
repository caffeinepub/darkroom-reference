import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { FilmChartEntry } from "../types";

export function useFilmChart() {
  const { actor, isFetching } = useActor(createActor);

  return useQuery<FilmChartEntry[]>({
    queryKey: ["filmChart"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listFilmChartEntries();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpdateFilmChartEntry() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      entry,
    }: { id: bigint; entry: FilmChartEntry }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateFilmChartEntry(id, entry);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["filmChart"] });
    },
  });
}
