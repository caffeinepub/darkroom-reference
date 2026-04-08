// Legacy type from v1 of the film chart schema.
// Kept here to support explicit migration from old stable state.
module {
  public type FilmChartEntryV1 = {
    id : Nat;
    filmBrand : Text;
    d76StockTime : Text;
    d76OneToOneTime : Text;
    ecoProFixerTime : Text;
    ecoProHypoclearTime : Text;
    photoFloTime : Text;
  };
};
