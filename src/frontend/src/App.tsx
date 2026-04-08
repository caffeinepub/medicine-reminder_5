import { CalendarCheck, History, Pill } from "lucide-react";
import { useState } from "react";
import HistoryPage from "./pages/HistoryPage";
import TodayPage from "./pages/TodayPage";
import type { Tab } from "./types";

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>("today");

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="bg-card border-b border-border shadow-sm sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shadow-sm">
            <Pill className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-lg font-display font-semibold text-foreground leading-none">
              Medicine Reminder
            </h1>
            <p className="text-xs text-muted-foreground mt-0.5">
              Daily medication tracker
            </p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="max-w-2xl mx-auto px-4 pb-0">
          <nav
            className="flex gap-1"
            role="tablist"
            aria-label="Navigation tabs"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "today"}
              aria-controls="today-panel"
              data-ocid="nav-today"
              onClick={() => setActiveTab("today")}
              className={[
                "flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-t-lg border-b-2 transition-smooth",
                activeTab === "today"
                  ? "border-primary text-primary bg-primary/5"
                  : "border-transparent text-muted-foreground hover:text-foreground hover:bg-muted/40",
              ].join(" ")}
            >
              <CalendarCheck className="w-4 h-4" />
              Today
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "history"}
              aria-controls="history-panel"
              data-ocid="nav-history"
              onClick={() => setActiveTab("history")}
              className={[
                "flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-t-lg border-b-2 transition-smooth",
                activeTab === "history"
                  ? "border-primary text-primary bg-primary/5"
                  : "border-transparent text-muted-foreground hover:text-foreground hover:bg-muted/40",
              ].join(" ")}
            >
              <History className="w-4 h-4" />
              History
            </button>
          </nav>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 bg-background">
        <div className="max-w-2xl mx-auto px-4 py-6">
          {activeTab === "today" ? (
            <div id="today-panel" role="tabpanel" aria-label="Today">
              <TodayPage />
            </div>
          ) : (
            <div id="history-panel" role="tabpanel" aria-label="History">
              <HistoryPage />
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-muted/40 border-t border-border py-4">
        <p className="text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()}.{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors duration-200 underline underline-offset-2"
          >
            Built with love using caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
