import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type DateKey = string;
export interface DailyRecord {
    statin: boolean;
    metosartan: boolean;
    date: DateKey;
    aspirin: boolean;
}
export enum Medicine {
    statin = "statin",
    metosartan = "metosartan",
    aspirin = "aspirin"
}
export interface backendInterface {
    getHistory(): Promise<Array<DailyRecord>>;
    getToday(): Promise<DailyRecord>;
    toggleMedicine(medicine: Medicine): Promise<DailyRecord>;
}
