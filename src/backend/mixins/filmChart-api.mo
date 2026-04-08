import List "mo:core/List";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import FilmChartLib "../lib/filmChart";
import Types "../types/filmChart";

mixin (
  accessControlState : AccessControl.AccessControlState,
  filmChartEntries : List.List<Types.FilmChartEntry>,
) {
  // Seed pre-populated data on first install; migrate on subsequent upgrades
  // to apply updated D76/EcoPro times, field renames, and new entries.
  if (filmChartEntries.size() == 0) {
    FilmChartLib.seedEntries(filmChartEntries);
  } else {
    FilmChartLib.migrateEntries(filmChartEntries);
  };

  public query func listFilmChartEntries() : async [Types.FilmChartEntry] {
    FilmChartLib.getAll(filmChartEntries);
  };

  public shared ({ caller }) func addFilmChartEntry(entry : Types.FilmChartEntry) : async Nat {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only instructors can add film chart entries");
    };
    let newId = filmChartEntries.size() + 1;
    filmChartEntries.add({ entry with id = newId });
    newId;
  };

  public shared ({ caller }) func updateFilmChartEntry(id : Nat, entry : Types.FilmChartEntry) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only instructors can update film chart entries");
    };
    FilmChartLib.update(filmChartEntries, id, entry);
  };

  public shared ({ caller }) func deleteFilmChartEntry(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only instructors can delete film chart entries");
    };
    var found = false;
    let filtered = filmChartEntries.filter(func(e) {
      if (e.id == id) { found := true; false } else { true }
    });
    if (found) {
      filmChartEntries.clear();
      filmChartEntries.append(filtered);
    };
    found;
  };
};
