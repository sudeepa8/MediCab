import AsyncStorage from "@react-native-async-storage/async-storage";
import { Redirect } from "expo-router";
import { useEffect, useState } from "react";

export default function Index() {
  const [isLoggedIn, setisLoggedIn] = useState(false);
  const [isLoading, setisLoading] = useState(true);

  useEffect(() => {
    let isMounted = true; // flag to check if the component is mounted

    const getData = async () => {
      try {
        const accessToken = await AsyncStorage.getItem("accessToken");
        if (isMounted) {
          setisLoggedIn(!!accessToken);
        }
      } catch (error) {
        console.log("Failed to retrieve access token from async storage", error);
      } finally {
        if (isMounted) {
          setisLoading(false);
        }
      }
    };

    getData();

    return () => {
      isMounted = false;
    };
  }, []);

  if (isLoading) {
    return null; 
  }

  return (
    <Redirect href={!isLoggedIn ? "/(routes)/onboarding" : "/(tabs)/home"} />
  );
}

// import EmailVerificationScreen from "@/screens/email-verification/email.verification.screen";
// import HomeScreen from "@/screens/home/home.screen";
// import LoginScreen from "@/screens/login/login.screen";
// import OnBoardingScreen from "@/screens/onboarding/onboarding.screen";
// import RegistrationScreen from "@/screens/registration/registration.screen";
// import OtpVerificationScreen from "@/screens/verification/otp-verification.screen";

// export default function Index() {
//   return     <OnBoardingScreen
//    />;
// }

