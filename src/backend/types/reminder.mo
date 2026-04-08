import Common "common";

module {
  public type DateKey = Common.DateKey;

  // The three fixed medicines tracked by this app
  public type Medicine = {
    #metosartan;
    #aspirin;
    #statin;
  };

  // Intake record for a single day — one bool per medicine
  public type DailyRecord = {
    date : DateKey;
    metosartan : Bool;
    aspirin : Bool;
    statin : Bool;
  };
};
