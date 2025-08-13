import { ImageSourcePropType } from "react-native";

export type images = {
  authBg: ImageSourcePropType;
  line: ImageSourcePropType;
  homeBanner: ImageSourcePropType;
  homeBannerTwo: ImageSourcePropType;
  user: ImageSourcePropType;
  profileUser: ImageSourcePropType;
  rideDetail: ImageSourcePropType;
  outStation: ImageSourcePropType;
  rideBg: ImageSourcePropType;
  destination: ImageSourcePropType;
  bookRide: ImageSourcePropType;
  trip: ImageSourcePropType;
  destinationDark: ImageSourcePropType;
  bgDarkOnboard: ImageSourcePropType;
  authBgDark: ImageSourcePropType;
  cab1: ImageSourcePropType;
  driver2: ImageSourcePropType;
  driver1: ImageSourcePropType;
};

const Images: images = {
  authBg: require("../../assets/images/authImage/authBg.png"),
  line: require("../../assets/images/gif/line.gif"),
  homeBanner: require("../../assets/images/homeScreenImage/homeBanner.png"),
  homeBannerTwo: require("../../assets/images/homeScreenImage/homeBannerTwo.png"),
  user: require("../../assets/images/homeScreenImage/user.png"),
  profileUser: require("../../assets/images/profileImage/profileUser.png"),
  rideDetail: require("../../assets/images/rideScreen/rideDetail.png"),
  outStation: require("../../assets/images/categoryScreen/outstation.png"),
  rideBg: require("../../assets/images/categoryScreen/rideBg.png"),
  destination: require("../../assets/images/onBoarding/destination.png"),
  bookRide: require("../../assets/images/onBoarding/bookRide.png"),
  trip: require("../../assets/images/onBoarding/trip.png"),
  destinationDark: require("../../assets/images/onBoarding/destinationDark.png"),
  bgDarkOnboard: require("../../assets/images/onBoarding/bgDarkOnboard.png"),
  authBgDark: require("../../assets/images/authImage/authBgDark.png"),
  cab1: require("../../assets/images/onBoarding/cab1.png"),
  driver2: require("../../assets/images/onBoarding/driver2.jpg"),
  driver1: require("../../assets/images/onBoarding/driver1.jpg"),
};
export default Images;
