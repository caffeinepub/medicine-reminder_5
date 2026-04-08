import Map "mo:core/Map";
import Types "types/reminder";
import ReminderMixin "mixins/reminder-api";

actor {
  let records = Map.empty<Types.DateKey, Types.DailyRecord>();

  include ReminderMixin(records);
};
