import { j as jsxRuntimeExports, a as cn, m as useActor, n as useQuery, o as useQueryClient, p as createActor } from "./index-XRWArn71.js";
import { u as useMutation } from "./useMutation-CjkA6aQR.js";
function Input({ className, type, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "input",
    {
      type,
      "data-slot": "input",
      className: cn(
        "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
        "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
        className
      ),
      ...props
    }
  );
}
function useFilmChart() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["filmChart"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listFilmChartEntries();
    },
    enabled: !!actor && !isFetching
  });
}
function useUpdateFilmChartEntry() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      entry
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateFilmChartEntry(id, entry);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["filmChart"] });
    }
  });
}
export {
  Input as I,
  useUpdateFilmChartEntry as a,
  useFilmChart as u
};
