import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import QuickLinksLib "../lib/quickLinks";
import Types "../types/quickLinks";

mixin (
  accessControlState : AccessControl.AccessControlState,
  resourceLinks : { var microsoftFormsUrl : Text; var cheqroomUrl : Text },
) {
  public query func getResourceLinks() : async Types.ResourceLinks {
    QuickLinksLib.get(resourceLinks);
  };

  public shared ({ caller }) func setMicrosoftFormsUrl(url : Text) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only instructors can update resource links");
    };
    resourceLinks.microsoftFormsUrl := url;
  };

  public shared ({ caller }) func setCheqroomUrl(url : Text) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only instructors can update resource links");
    };
    resourceLinks.cheqroomUrl := url;
  };
};
