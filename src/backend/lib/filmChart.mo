import List "mo:core/List";
import Types "../types/filmChart";

module {
  public type FilmChartEntry = Types.FilmChartEntry;

  // Universal chemical step values — same for all film stocks
  let preSoakTime : Nat = 30;
  let preSoakNotes : Text = "Fill and empty the tank with water for a total of 30 seconds";
  let fixerTime : Float = 5.0;
  let fixerAgitationNote : Text = "Agitate continuously for first 1 minute, then 10 seconds per minute after";
  let washTime : Nat = 30;
  let washNotes : Text = "Fill and empty the tank with water for a total of 30 seconds";
  let hypoclearTime : Float = 2.0;
  let hypoclearAgitationNote : Text = "Agitate continuously for full 2 minutes";
  let finalWashTime : Nat = 5;
  let finalWashNotes : Text = "Cylinder wash";
  let photoFloTime : Float = 0.5;
  let photoFloAgitationNote : Text = "No agitation";
  let dryTime : Nat = 20;
  let dryNotes : Text = "Hang film to dry in cabinet for 20 minutes";

  func makeEntry(
    id : Nat,
    filmBrand : Text,
    d76StockTime : Text,
    d76OneToOneTime : Text,
    ecoProDevTime : Text,
  ) : FilmChartEntry {
    {
      id;
      filmBrand;
      d76StockTime;
      d76OneToOneTime;
      ecoProDevTime;
      preSoakTime;
      preSoakNotes;
      fixerTime;
      fixerAgitationNote;
      washTime;
      washNotes;
      hypoclearTime;
      hypoclearAgitationNote;
      finalWashTime;
      finalWashNotes;
      photoFloTime;
      photoFloAgitationNote;
      dryTime;
      dryNotes;
    };
  };

  // Pre-populated 35mm film stock data at 68°F, D76 1+1 and EcoPro 1+1 development times.
  // Times are in minutes. Entries are grouped by film stock; pushed ISO variants are separate entries.
  func getSeedData() : [FilmChartEntry] {
    [
      makeEntry(1,  "ILFORD DELTA 100",              "", "10",   "11"),
      makeEntry(2,  "ILFORD DELTA 400",              "", "11",   ""),
      makeEntry(3,  "ILFORD HP5+ 400",               "", "13",   "13"),
      makeEntry(4,  "ILFORD HP5+ 400 @ EI 800",      "", "16.5", "14"),
      makeEntry(5,  "ILFORD FP4+ 125",               "", "11",   ""),
      makeEntry(6,  "ILFORD FP4+ 400 (pushed)",      "", "18",   ""),
      makeEntry(7,  "Arista EDU ULTRA 100",           "", "10",   ""),
      makeEntry(8,  "Arista EDU ULTRA 400",           "", "15",   "14"),
      makeEntry(9,  "Arista EDU ULTRA 400 @ EI 800",  "", "17",   "18"),
      makeEntry(10, "Kodak TMAX 100",                "", "10",   "10"),
      makeEntry(11, "Kodak TMAX 400",                "", "11",   "9.25"),
      makeEntry(12, "Kodak Tri-X 400",               "", "11",   "9"),
      makeEntry(13, "Kentmere 400",                  "", "11",   "12"),
    ]
  };

  public func seedEntries(entries : List.List<FilmChartEntry>) {
    if (entries.size() == 0) {
      for (entry in getSeedData().values()) {
        entries.add(entry);
      };
    };
  };

  // Migration: replace all entries with fresh seed data to pick up new fields and corrected times.
  public func migrateEntries(entries : List.List<FilmChartEntry>) {
    entries.clear();
    for (entry in getSeedData().values()) {
      entries.add(entry);
    };
  };

  public func getAll(entries : List.List<FilmChartEntry>) : [FilmChartEntry] {
    entries.toArray();
  };

  public func update(entries : List.List<FilmChartEntry>, id : Nat, entry : FilmChartEntry) : Bool {
    var found = false;
    entries.mapInPlace(
      func(existing) {
        if (existing.id == id) {
          found := true;
          { entry with id = id };
        } else {
          existing;
        };
      }
    );
    found;
  };
};
