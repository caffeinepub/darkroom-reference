import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Storage "mo:caffeineai-object-storage/Storage";
import AccessControl "mo:caffeineai-authorization/access-control";
import GuidesLib "../lib/guides";
import Types "../types/guides";
import CommonTypes "../types/common";

mixin (
  accessControlState : AccessControl.AccessControlState,
  guides : Map.Map<CommonTypes.GuideId, Types.GuideMetadata>,
  nextGuideId : { var val : Nat },
) {
  public query func listGuides() : async [Types.GuideMetadata] {
    GuidesLib.getAll(guides);
  };

  public query func getGuide(id : CommonTypes.GuideId) : async ?Types.GuideMetadata {
    guides.get(id);
  };

  public shared ({ caller }) func addGuide(title : Text, description : ?Text, fileKey : Storage.ExternalBlob, filename : Text) : async CommonTypes.GuideId {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only instructors can add guides");
    };
    GuidesLib.add(guides, nextGuideId, title, description, fileKey, filename, Time.now());
  };

  public shared ({ caller }) func deleteGuide(id : CommonTypes.GuideId) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only instructors can delete guides");
    };
    GuidesLib.delete(guides, id);
  };
};
