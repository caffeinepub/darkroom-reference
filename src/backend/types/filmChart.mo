module {
  public type FilmChartEntry = {
    id : Nat;
    filmBrand : Text;
    d76StockTime : Text;
    d76OneToOneTime : Text;
    ecoProDevTime : Text;
    preSoakTime : Nat;
    preSoakNotes : Text;
    fixerTime : Float;
    fixerAgitationNote : Text;
    washTime : Nat;
    washNotes : Text;
    hypoclearTime : Float;
    hypoclearAgitationNote : Text;
    finalWashTime : Nat;
    finalWashNotes : Text;
    photoFloTime : Float;
    photoFloAgitationNote : Text;
    dryTime : Nat;
    dryNotes : Text;
  };
};
