import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { DailyRecord, Medicine } from "../backend.d";

export function useToday() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<DailyRecord>({
    queryKey: ["today"],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not ready");
      return actor.getToday();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useHistory() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<DailyRecord[]>({
    queryKey: ["history"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getHistory();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useToggleMedicine() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation<DailyRecord, Error, Medicine>({
    mutationFn: async (medicine: Medicine) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.toggleMedicine(medicine);
    },
    onSuccess: (updated) => {
      queryClient.setQueryData<DailyRecord>(["today"], updated);
      queryClient.invalidateQueries({ queryKey: ["history"] });
    },
  });
}
