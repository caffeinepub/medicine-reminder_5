export type { DailyRecord, Medicine } from "./backend.d";

export type Tab = "today" | "history";

export interface MedicineInfo {
  key: keyof Pick<
    import("./backend.d").DailyRecord,
    "metosartan" | "aspirin" | "statin"
  >;
  label: string;
  description: string;
  color: string;
  icon: string;
}

export const MEDICINES: MedicineInfo[] = [
  {
    key: "metosartan",
    label: "Metosartan",
    description: "Blood pressure medication",
    color: "sage",
    icon: "💊",
  },
  {
    key: "aspirin",
    label: "Aspirin",
    description: "Heart health & anti-inflammatory",
    color: "mint",
    icon: "🩺",
  },
  {
    key: "statin",
    label: "Statin",
    description: "Cholesterol management",
    color: "cream",
    icon: "💉",
  },
];
