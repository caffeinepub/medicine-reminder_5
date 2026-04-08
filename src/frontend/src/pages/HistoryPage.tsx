import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ChevronDown, ChevronUp, RefreshCw } from "lucide-react";
import { useState } from "react";
import type { DailyRecord } from "../backend.d";
import { useHistory } from "../hooks/useMedicines";
import { MEDICINES } from "../types";

function formatDate(dateStr: string): {
  day: string;
  month: string;
  weekday: string;
  full: string;
} {
  const date = new Date(`${dateStr}T00:00:00`);
  return {
    day: date.toLocaleDateString("en-US", { day: "2-digit" }),
    month: date.toLocaleDateString("en-US", { month: "short" }),
    weekday: date.toLocaleDateString("en-US", { weekday: "short" }),
    full: date.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    }),
  };
}

function getTodayStr() {
  return new Date().toISOString().slice(0, 10);
}

function getDayStatus(record: DailyRecord): {
  label: string;
  variant: "default" | "secondary" | "destructive";
} {
  const count = [record.metosartan, record.aspirin, record.statin].filter(
    Boolean,
  ).length;
  if (count === 3) return { label: "All taken", variant: "default" };
  if (count === 0) return { label: "None taken", variant: "destructive" };
  return { label: `${count}/3 taken`, variant: "secondary" };
}

const MED_ABBREV: Record<string, string> = {
  metosartan: "M",
  aspirin: "A",
  statin: "S",
};

function HistoryRow({ record }: { record: DailyRecord }) {
  const [expanded, setExpanded] = useState(false);
  const { day, month, weekday, full } = formatDate(record.date);
  const status = getDayStatus(record);
  const isToday = record.date === getTodayStr();

  return (
    <div
      className={[
        "rounded-2xl border transition-smooth overflow-hidden",
        isToday
          ? "bg-primary/5 border-primary/30 shadow-sm"
          : "bg-card border-border hover:border-primary/20 hover:shadow-sm",
      ].join(" ")}
      data-ocid="history-row"
    >
      {/* Collapsed row */}
      <button
        type="button"
        aria-expanded={expanded}
        aria-label={`${full}, ${status.label}. ${expanded ? "Collapse" : "Expand"} details.`}
        onClick={() => setExpanded((v) => !v)}
        className="w-full flex items-center gap-3 px-4 py-3 text-left"
      >
        {/* Date block */}
        <div className="w-11 shrink-0 text-center">
          {isToday && (
            <p className="text-[10px] font-medium text-primary uppercase tracking-widest leading-none mb-0.5">
              Today
            </p>
          )}
          <p className="text-base font-display font-bold text-foreground leading-none">
            {day}
          </p>
          <p className="text-[11px] text-muted-foreground uppercase tracking-wide mt-0.5">
            {month}
          </p>
          <p className="text-[11px] text-muted-foreground">{weekday}</p>
        </div>

        {/* Dot indicators */}
        <div className="flex-1 flex items-center gap-2">
          {MEDICINES.map((med) => {
            const taken = record[med.key];
            return (
              <div key={med.key} className="flex flex-col items-center gap-1">
                <div
                  className={[
                    "w-5 h-5 rounded-full transition-smooth",
                    taken
                      ? "bg-primary shadow-[0_0_0_2px_oklch(var(--primary)/0.15)]"
                      : "bg-muted border border-border",
                  ].join(" ")}
                  aria-hidden="true"
                />
                <span
                  className={[
                    "text-[10px] font-bold uppercase",
                    taken ? "text-primary" : "text-muted-foreground/50",
                  ].join(" ")}
                >
                  {MED_ABBREV[med.key]}
                </span>
              </div>
            );
          })}
        </div>

        {/* Status badge + chevron */}
        <div className="flex items-center gap-2 shrink-0">
          <Badge
            variant={status.variant}
            className="text-xs rounded-full px-2 py-0.5 hidden sm:inline-flex"
          >
            {status.label}
          </Badge>
          {expanded ? (
            <ChevronUp className="w-4 h-4 text-muted-foreground" />
          ) : (
            <ChevronDown className="w-4 h-4 text-muted-foreground" />
          )}
        </div>
      </button>

      {/* Expanded detail */}
      {expanded && (
        <div
          className="border-t border-border px-4 pb-4 pt-3"
          data-ocid="history-row-expanded"
        >
          <p className="text-xs text-muted-foreground mb-3 font-medium">
            {full}
          </p>
          <div className="grid grid-cols-3 gap-2">
            {MEDICINES.map((med) => {
              const taken = record[med.key];
              return (
                <div
                  key={med.key}
                  className={[
                    "rounded-xl p-3 flex flex-col items-center gap-1.5 border transition-smooth",
                    taken
                      ? "bg-primary/8 border-primary/20"
                      : "bg-muted/60 border-border",
                  ].join(" ")}
                >
                  <div
                    className={[
                      "w-7 h-7 rounded-full flex items-center justify-center",
                      taken ? "bg-primary" : "bg-muted border border-border",
                    ].join(" ")}
                  >
                    {taken ? (
                      <span className="text-primary-foreground text-sm font-bold">
                        ✓
                      </span>
                    ) : (
                      <span className="text-muted-foreground/40 text-sm font-bold">
                        –
                      </span>
                    )}
                  </div>
                  <p
                    className={[
                      "text-xs font-semibold text-center leading-tight",
                      taken ? "text-primary" : "text-muted-foreground",
                    ].join(" ")}
                  >
                    {med.label}
                  </p>
                  <p
                    className={[
                      "text-[10px] font-medium",
                      taken ? "text-primary/70" : "text-muted-foreground/50",
                    ].join(" ")}
                  >
                    {taken ? "Taken" : "Missed"}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

function AdherenceMeter({ rate }: { rate: number }) {
  const segments = 10;
  const filled = Math.round((rate / 100) * segments);
  const keys = [
    "s0",
    "s1",
    "s2",
    "s3",
    "s4",
    "s5",
    "s6",
    "s7",
    "s8",
    "s9",
  ] as const;
  return (
    <div className="flex gap-1" aria-hidden="true">
      {keys.map((k, i) => (
        <div
          key={k}
          className={[
            "h-2 flex-1 rounded-full transition-smooth",
            i < filled ? "bg-primary" : "bg-muted",
          ].join(" ")}
        />
      ))}
    </div>
  );
}

export default function HistoryPage() {
  const { data: history, isLoading, isError, refetch } = useHistory();

  if (isLoading) {
    return (
      <div className="space-y-3" data-ocid="history-loading">
        <Skeleton className="h-6 w-40 mb-1" />
        <Skeleton className="h-4 w-28 mb-4" />
        <div className="grid grid-cols-3 gap-3 mb-5">
          {(["sk1", "sk2", "sk3"] as const).map((k) => (
            <Skeleton key={k} className="h-24 w-full rounded-2xl" />
          ))}
        </div>
        {(["s1", "s2", "s3", "s4", "s5", "s6"] as const).map((k) => (
          <Skeleton key={k} className="h-[72px] w-full rounded-2xl" />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center py-16" data-ocid="history-error">
        <div className="w-16 h-16 rounded-2xl bg-destructive/10 flex items-center justify-center mx-auto mb-4">
          <RefreshCw className="w-7 h-7 text-destructive" />
        </div>
        <h2 className="text-lg font-display font-semibold text-foreground mb-2">
          Couldn't load history
        </h2>
        <p className="text-sm text-muted-foreground mb-5">Please try again.</p>
        <button
          type="button"
          onClick={() => refetch()}
          className="px-5 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-xl hover:bg-primary/90 transition-smooth"
          data-ocid="history-retry"
        >
          Retry
        </button>
      </div>
    );
  }

  const records = history ?? [];

  if (records.length === 0) {
    return (
      <div className="text-center py-16" data-ocid="history-empty">
        <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-4 text-2xl">
          📅
        </div>
        <h2 className="text-lg font-display font-semibold text-foreground mb-2">
          No history yet
        </h2>
        <p className="text-sm text-muted-foreground max-w-xs mx-auto">
          Start tracking your medicines on the Today tab — your records will
          appear here.
        </p>
      </div>
    );
  }

  // Sort descending — most recent first, max 30 records
  const sorted = [...records]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 30);

  const totalDays = sorted.length;
  const totalDoses = totalDays * 3;
  const takenDoses = sorted.reduce(
    (sum, r) =>
      sum + [r.metosartan, r.aspirin, r.statin].filter(Boolean).length,
    0,
  );
  const perfectDays = sorted.filter(
    (r) => r.metosartan && r.aspirin && r.statin,
  ).length;
  const adherenceRate =
    totalDoses > 0 ? Math.round((takenDoses / totalDoses) * 100) : 0;

  return (
    <div className="space-y-5" data-ocid="history-page">
      {/* Header */}
      <div>
        <h2 className="text-xl font-display font-semibold text-foreground mb-0.5">
          30-Day History
        </h2>
        <p className="text-sm text-muted-foreground">
          {totalDays} {totalDays === 1 ? "day" : "days"} tracked
        </p>
      </div>

      {/* Adherence overview card */}
      <div
        className="bg-card border border-border rounded-2xl p-4"
        data-ocid="adherence-card"
      >
        <div className="flex items-end justify-between mb-3">
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
              Overall Adherence
            </p>
            <p className="text-3xl font-display font-bold text-primary leading-none">
              {adherenceRate}
              <span className="text-xl font-semibold text-primary/70">%</span>
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              {takenDoses} of {totalDoses} doses taken
            </p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-display font-bold text-foreground leading-none">
              {perfectDays}
            </p>
            <p className="text-xs text-muted-foreground mt-1">perfect days</p>
          </div>
        </div>
        <AdherenceMeter rate={adherenceRate} />
      </div>

      {/* Per-medicine stats */}
      <div className="grid grid-cols-3 gap-2">
        {MEDICINES.map((med) => {
          const taken = sorted.filter((r) => r[med.key]).length;
          const pct = totalDays > 0 ? Math.round((taken / totalDays) * 100) : 0;
          return (
            <div
              key={med.key}
              className="bg-card border border-border rounded-2xl p-3 text-center"
              data-ocid={`stat-${med.key}`}
            >
              <p className="text-xl font-display font-bold text-primary">
                {pct}%
              </p>
              <p className="text-xs font-semibold text-foreground mt-0.5 truncate">
                {med.label}
              </p>
              <p className="text-[10px] text-muted-foreground">
                {taken}/{totalDays} days
              </p>
            </div>
          );
        })}
      </div>

      {/* Column headers */}
      <div className="flex items-center gap-3 px-4">
        <p className="w-11 text-xs font-medium text-muted-foreground uppercase tracking-wide shrink-0">
          Date
        </p>
        <div className="flex-1 flex gap-2">
          {MEDICINES.map((med) => (
            <p
              key={med.key}
              className="flex-1 text-center text-xs font-bold text-muted-foreground uppercase tracking-wide"
            >
              {MED_ABBREV[med.key]}
            </p>
          ))}
        </div>
        <p className="w-4 shrink-0" />
      </div>

      {/* Record list */}
      <div
        className="space-y-2"
        aria-label="Medication history"
        data-ocid="history-list"
      >
        {sorted.map((record) => (
          <HistoryRow key={record.date} record={record} />
        ))}
      </div>
    </div>
  );
}
