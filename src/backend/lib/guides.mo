import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Int "mo:core/Int";
import Time "mo:core/Time";
import Storage "mo:caffeineai-object-storage/Storage";
import Types "../types/guides";
import CommonTypes "../types/common";

module {
  public type GuideMetadata = Types.GuideMetadata;
  public type GuideId = CommonTypes.GuideId;

  public func add(
    guides : Map.Map<GuideId, GuideMetadata>,
    nextId : { var val : Nat },
    title : Text,
    description : ?Text,
    fileKey : Storage.ExternalBlob,
    filename : Text,
    now : CommonTypes.Timestamp,
  ) : GuideId {
    let id = nextId.val;
    nextId.val += 1;
    let guide : GuideMetadata = {
      id;
      title;
      description;
      uploadDate = now;
      fileKey;
      filename;
    };
    guides.add(id, guide);
    id;
  };

  public func getAll(guides : Map.Map<GuideId, GuideMetadata>) : [GuideMetadata] {
    let values = guides.values();
    let arr = values.toArray();
    // Sort by uploadDate descending (most recent first)
    arr.sort(func(a, b) = Int.compare(b.uploadDate, a.uploadDate));
  };

  public func delete(guides : Map.Map<GuideId, GuideMetadata>, id : GuideId) : Bool {
    let exists = guides.get(id) != null;
    if (exists) {
      guides.remove(id);
    };
    exists;
  };
};
