import Types "../types/quickLinks";

module {
  public type ResourceLinks = Types.ResourceLinks;

  public func get(links : { var microsoftFormsUrl : Text; var cheqroomUrl : Text }) : ResourceLinks {
    {
      microsoftFormsUrl = links.microsoftFormsUrl;
      cheqroomUrl = links.cheqroomUrl;
    };
  };

  public func update(
    links : { var microsoftFormsUrl : Text; var cheqroomUrl : Text },
    microsoftFormsUrl : Text,
    cheqroomUrl : Text,
  ) {
    links.microsoftFormsUrl := microsoftFormsUrl;
    links.cheqroomUrl := cheqroomUrl;
  };
};
