import List "mo:core/List";
import Principal "mo:core/Principal";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // Initialize the access control state
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  public type Network = {
    ssid : Text;
    signalStrength : Float;
    security : Text;
  };

  public type WiFiReading = {
    timestamp : Int;
    networks : [Network];
  };

  public type UserProfile = {
    name : Text;
  };

  let readingsByUser = Map.empty<Principal, List.List<WiFiReading>>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  // User Profile Management
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Wi-Fi Readings Management
  public shared ({ caller }) func addReading(reading : WiFiReading) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add readings");
    };

    let existing = switch (readingsByUser.get(caller)) {
      case (?list) { list };
      case (null) {
        List.empty<WiFiReading>();
      };
    };

    existing.add(reading);
    readingsByUser.add(caller, existing);
  };

  public query ({ caller }) func getReadings() : async [WiFiReading] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can fetch readings");
    };
    switch (readingsByUser.get(caller)) {
      case (?list) { list.toArray() };
      case (null) { [] };
    };
  };

  public shared ({ caller }) func clearReadings() : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can clear readings");
    };
    readingsByUser.remove(caller);
  };
};
