import { Skeleton } from "@/components/ui/skeleton";
import {
  CheckCircle2,
  Circle,
  Loader2,
  RefreshCw,
  Sparkles,
} from "lucide-react";
import { Medicine } from "../backend.d";
import { useToday, useToggleMedicine } from "../hooks/useMedicines";
import { MEDICINES } from "../types";

function getTodayLabel(): string {
  return new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

export default function TodayPage() {
  const { data: record, isLoading, isError, refetch } = useToday();
  const toggleMutation = useToggleMedicine();

  const takenCount = record
    ? [record.metosartan, record.aspirin, record.statin].filter(Boolean).length
    : 0;

  const allTaken = takenCount === 3;
  const progressPercent = (takenCount / 3) * 100;

  if (isLoading) {
    return (
      <div className="space-y-5" data-ocid="today-loading">
        <div className="space-y-2">
          <Skeleton className="h-4 w-48 rounded-lg" />
          <Skeleton className="h-7 w-36 rounded-lg" />
        </div>
        <div className="rounded-2xl bg-card border border-border p-4 space-y-3">
          <div className="flex items-center justify-between">
            <Skeleton className="h-4 w-24 rounded" />
            <Skeleton className="h-4 w-16 rounded" />
          </div>
          <Skeleton className="h-2.5 w-full rounded-full" />
        </div>
        {["metosartan", "aspirin", "statin"].map((k) => (
          <Skeleton key={k} className="h-[88px] w-full rounded-2xl" />
        ))}
      </div>
    );
  }

  if (isError || !record) {
    return (
      <div className="text-center py-16" data-ocid="today-error">
        <div className="w-16 h-16 rounded-2xl bg-destructive/10 flex items-center justify-center mx-auto mb-4">
          <RefreshCw className="w-7 h-7 text-destructive" />
        </div>
        <h2 className="text-lg font-display font-semibold text-foreground mb-2">
          Couldn't load today's record
        </h2>
        <p className="text-sm text-muted-foreground mb-5">
          Please check your connection and try again.
        </p>
        <button
          type="button"
          onClick={() => refetch()}
          className="px-5 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-xl hover:bg-primary/90 transition-smooth"
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5" data-ocid="today-page">
      {/* Date heading */}
      <div>
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-widest mb-1">
          {getTodayLabel()}
        </p>
        <h2 className="text-2xl font-display font-bold text-foreground">
          {allTaken ? "All done for today" : "Daily Medicines"}
        </h2>
      </div>

      {/* Progress card */}
      <div className="rounded-2xl bg-card border border-border px-5 py-4 space-y-3 shadow-sm">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-foreground">
            {takenCount === 0
              ? "None taken yet"
              : takenCount === 3
                ? "All medicines taken"
                : `${takenCount} of 3 taken`}
          </span>
          <span
            className={[
              "text-sm font-bold tabular-nums",
              allTaken
                ? "text-primary"
                : takenCount > 0
                  ? "text-secondary"
                  : "text-muted-foreground",
            ].join(" ")}
          >
            {takenCount}/3
          </span>
        </div>
        <div
          className="w-full h-2.5 bg-muted rounded-full overflow-hidden"
          role="progressbar"
          tabIndex={0}
          aria-valuenow={takenCount}
          aria-valuemin={0}
          aria-valuemax={3}
          aria-label={`${takenCount} of 3 medicines taken`}
        >
          <div
            className={[
              "h-full rounded-full transition-all duration-700 ease-out",
              allTaken ? "bg-primary" : "bg-secondary",
            ].join(" ")}
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <div className="flex gap-1.5">
          {MEDICINES.map((med) => {
            const taken = record[med.key];
            return (
              <div
                key={med.key}
                className={[
                  "flex-1 h-1 rounded-full transition-all duration-500",
                  taken ? "bg-primary/80" : "bg-border",
                ].join(" ")}
                aria-hidden="true"
              />
            );
          })}
        </div>
      </div>

      {/* Medicine Cards */}
      <ul className="space-y-3" aria-label="Medicine checklist">
        {MEDICINES.map((med) => {
          const taken = record[med.key];
          const isToggling =
            toggleMutation.isPending &&
            toggleMutation.variables ===
              (Medicine[med.key] as unknown as Medicine);

          return (
            <li key={med.key}>
              <button
                type="button"
                data-ocid={`medicine-${med.key}`}
                aria-pressed={taken}
                aria-label={`${med.label} – ${taken ? "taken, click to unmark" : "not taken, click to mark as taken"}`}
                onClick={() =>
                  toggleMutation.mutate(
                    Medicine[med.key] as unknown as Medicine,
                  )
                }
                disabled={isToggling}
                className={[
                  "w-full flex items-center gap-4 px-5 py-4 rounded-2xl border text-left",
                  "transition-smooth hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  "disabled:cursor-wait",
                  taken
                    ? "bg-primary/[.07] border-primary/30 shadow-sm"
                    : "bg-card border-border hover:border-primary/25",
                ].join(" ")}
              >
                {/* Medicine icon */}
                <div
                  className={[
                    "w-12 h-12 rounded-xl flex items-center justify-center text-xl shrink-0 transition-smooth",
                    taken ? "bg-primary/15 opacity-70" : "bg-muted",
                  ].join(" ")}
                >
                  {med.icon}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p
                    className={[
                      "font-display font-semibold text-sm leading-tight transition-smooth",
                      taken
                        ? "line-through text-muted-foreground"
                        : "text-foreground",
                    ].join(" ")}
                  >
                    {med.label}
                  </p>
                  <p
                    className={[
                      "text-xs mt-0.5 truncate transition-smooth",
                      taken
                        ? "text-muted-foreground/60"
                        : "text-muted-foreground",
                    ].join(" ")}
                  >
                    {taken ? "Taken today ✓" : med.description}
                  </p>
                </div>

                {/* Check indicator */}
                <div className="shrink-0 transition-smooth">
                  {isToggling ? (
                    <Loader2 className="w-6 h-6 text-primary animate-spin" />
                  ) : taken ? (
                    <CheckCircle2 className="w-6 h-6 text-primary" />
                  ) : (
                    <Circle className="w-6 h-6 text-muted-foreground/50" />
                  )}
                </div>
              </button>
            </li>
          );
        })}
      </ul>

      {/* All-taken celebration */}
      {allTaken && (
        <div
          className="rounded-2xl border border-primary/25 bg-primary/[.07] px-5 py-4 text-center space-y-1 shadow-sm"
          data-ocid="all-taken-banner"
        >
          <div className="flex items-center justify-center gap-2 mb-1">
            <Sparkles className="w-4 h-4 text-primary" />
            <p className="text-sm font-display font-semibold text-primary">
              All medicines taken!
            </p>
            <Sparkles className="w-4 h-4 text-primary" />
          </div>
          <p className="text-xs text-muted-foreground">
            Great job staying consistent with your health routine.
          </p>
        </div>
      )}

      {/* Empty encouragement */}
      {takenCount === 0 && (
        <p
          className="text-center text-xs text-muted-foreground pt-2"
          data-ocid="empty-nudge"
        >
          Tap a card above to mark a medicine as taken.
        </p>
      )}
    </div>
  );
}
