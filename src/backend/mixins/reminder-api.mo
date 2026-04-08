import Map "mo:core/Map";
import Text "mo:core/Text";
import ReminderLib "../lib/reminder";
import Types "../types/reminder";

mixin (records : Map.Map<Types.DateKey, Types.DailyRecord>) {
  // Get today's intake record (all-false defaults if no entry yet)
  public query func getToday() : async Types.DailyRecord {
    ReminderLib.getOrCreateToday(records);
  };

  // Toggle a medicine taken/not-taken for today; prunes old records after update
  public func toggleMedicine(medicine : Types.Medicine) : async Types.DailyRecord {
    let current = ReminderLib.getOrCreateToday(records);
    let updated = ReminderLib.toggleMedicine(current, medicine);
    records.add(updated.date, updated);
    ReminderLib.pruneOldRecords(records);
    updated;
  };

  // Return up to 30 days of history, newest first
  public query func getHistory() : async [Types.DailyRecord] {
    ReminderLib.getHistory(records);
  };
};
