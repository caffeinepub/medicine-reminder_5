import Map "mo:core/Map";
import Time "mo:core/Time";
import Int "mo:core/Int";
import Iter "mo:core/Iter";
import Array "mo:core/Array";
import Text "mo:core/Text";
import Types "../types/reminder";

module {
  public type DailyRecord = Types.DailyRecord;
  public type Medicine = Types.Medicine;
  public type DateKey = Types.DateKey;
  public type RecordMap = Map.Map<DateKey, DailyRecord>;

  // Convert a nanosecond timestamp to a "YYYY-MM-DD" date key
  public func timestampToDateKey(ts : Int) : DateKey {
    let secs : Int = ts / 1_000_000_000;
    let days : Int = secs / 86400;
    let z : Int = days + 719468;
    let era : Int = (if (z >= 0) z else z - 146096) / 146097;
    let doe : Int = z - era * 146097;
    let yoe : Int = (doe - doe / 1460 + doe / 36524 - doe / 146096) / 365;
    let y : Int = yoe + era * 400;
    let doy : Int = doe - (365 * yoe + yoe / 4 - yoe / 100);
    let mp : Int = (5 * doy + 2) / 153;
    let d : Int = doy - (153 * mp + 2) / 5 + 1;
    let m : Int = mp + (if (mp < 10) 3 else -9);
    let yr : Int = y + (if (m <= 2) 1 else 0);
    let monthStr = if (m < 10) "0" # m.toText() else m.toText();
    let dayStr = if (d < 10) "0" # d.toText() else d.toText();
    yr.toText() # "-" # monthStr # "-" # dayStr;
  };

  // Return today's date key using current time
  public func todayKey() : DateKey {
    timestampToDateKey(Time.now());
  };

  // Get today's record from the map, or a fresh all-false record
  public func getOrCreateToday(records : RecordMap) : DailyRecord {
    let key = todayKey();
    switch (records.get(key)) {
      case (?record) record;
      case null {
        { date = key; metosartan = false; aspirin = false; statin = false };
      };
    };
  };

  // Toggle a medicine on an existing record and return updated record
  public func toggleMedicine(record : DailyRecord, medicine : Medicine) : DailyRecord {
    switch (medicine) {
      case (#metosartan) {
        { date = record.date; metosartan = not record.metosartan; aspirin = record.aspirin; statin = record.statin };
      };
      case (#aspirin) {
        { date = record.date; metosartan = record.metosartan; aspirin = not record.aspirin; statin = record.statin };
      };
      case (#statin) {
        { date = record.date; metosartan = record.metosartan; aspirin = record.aspirin; statin = not record.statin };
      };
    };
  };

  // Return the last 30 days of records sorted newest-first
  public func getHistory(records : RecordMap) : [DailyRecord] {
    let all = records.values().toArray();
    let sorted = all.sort(func(a, b) = Text.compare(b.date, a.date));
    if (sorted.size() <= 30) sorted
    else sorted.sliceToArray(0, 30);
  };

  // Remove records older than 30 days from the map (mutates in place)
  public func pruneOldRecords(records : RecordMap) : () {
    let cutoff = timestampToDateKey(Time.now() - 30 * 86400 * 1_000_000_000);
    let toRemove = records.keys().filter(func(k : DateKey) : Bool { Text.compare(k, cutoff) == #less }).toArray(
      
    );
    toRemove.forEach(func(k : DateKey) { records.remove(k) });
  };
};
