import List "mo:core/List";
import Map "mo:core/Map";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import MixinObjectStorage "mo:caffeineai-object-storage/Mixin";
import CommonTypes "types/common";
import FilmChartTypes "types/filmChart";
import GuidesTypes "types/guides";
import FilmChartMixin "mixins/filmChart-api";
import GuidesMixin "mixins/guides-api";
import QuickLinksMixin "mixins/quickLinks-api";



actor {
  // Authorization state
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Object storage infrastructure
  include MixinObjectStorage();

  // Film chart state — pre-populated list of 35mm film stocks
  let filmChartEntries = List.empty<FilmChartTypes.FilmChartEntry>();
  include FilmChartMixin(accessControlState, filmChartEntries);

  // Guides state
  let guides = Map.empty<CommonTypes.GuideId, GuidesTypes.GuideMetadata>();
  let nextGuideId = { var val : Nat = 1 };
  include GuidesMixin(accessControlState, guides, nextGuideId);

  // Quick links state
  let resourceLinks = { var microsoftFormsUrl = "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=l4P8L0HDMkuiJc_0S1jwj3v-qku6mb9EusHriUhGEnFUQUdYQUtXQVQySkJRTDkwNVZPOUE0RVVPSi4u"; var cheqroomUrl = "" };
  include QuickLinksMixin(accessControlState, resourceLinks);
};
