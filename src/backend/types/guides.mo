import Storage "mo:caffeineai-object-storage/Storage";
import CommonTypes "common";

module {
  public type GuideId = CommonTypes.GuideId;

  public type GuideMetadata = {
    id : GuideId;
    title : Text;
    description : ?Text;
    uploadDate : CommonTypes.Timestamp;
    fileKey : Storage.ExternalBlob;
    filename : Text;
  };
};
