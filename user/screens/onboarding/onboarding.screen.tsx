import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
  Animated,
  StyleSheet,
} from "react-native";
import Swiper from "react-native-swiper";
import { router } from "expo-router";
import color from "@/themes/app.colors";
import Images from "@/utils/images";

const { width, height } = Dimensions.get("window");

const slides = [
  {
    key: "slide1",
    title: "Fast & Reliable",
    description: "Experience the fastest ambulance service at your fingertips.",
    image: Images.a,
    gradientColors: ["#4ca6f0ff", "#2575fc"],
  },
  {
    key: "slide2",
    title: "Real-Time Tracking",
    description: "Track your ambulance live and receive instant updates.",
    image: Images.b,
    gradientColors: ["#5f79ebff", "#ff4b2b"],
  },
  {
    key: "slide3",
    title: "24/7 Emergency Support",
    description: "Help is just a tap away, any time of the day.",
    image: Images.c,
    gradientColors: ["#4a8debff", "#38ef7d"],
  },
];

export default function OnBoardingScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // swiperRef typed as any to satisfy TS and avoid ref assignment issues
  const swiperRef = useRef<any>(null);

  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: (currentIndex + 1) / slides.length,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [currentIndex]);

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, width - 60],
  });

  const isLastSlide = currentIndex === slides.length - 1;

  return (
    <SafeAreaView style={styles.container}>
      <Swiper
        ref={swiperRef}
        loop={false}
        onIndexChanged={setCurrentIndex}
        showsPagination={false}
      >
        {slides.map(({ key, title, description, image, gradientColors }) => (
          <View key={key} style={styles.slide}>
            {/* Curved background */}
            <View style={styles.curvedBackgroundWrapper}>
              <Animated.View
                style={[
                  styles.curvedBackground,
                  {
                    backgroundColor: gradientColors[0],
                    shadowColor: gradientColors[1],
                    shadowOpacity: 0.8,
                    shadowRadius: 30,
                  },
                ]}
              />
            </View>

            {/* Image */}
            <Image source={image} style={styles.image} resizeMode="contain" />

            {/* Text */}
            <View style={styles.textContainer}>
              <Text style={styles.title}>{title}</Text>
              <Text style={styles.description}>{description}</Text>
            </View>
          </View>
        ))}
      </Swiper>

      {/* Progress Bar at Bottom */}
      <View style={styles.progressBarContainer}>
        <Animated.View
          style={[styles.progressBarFill, { width: progressWidth }]}
        />
      </View>

      {/* Next Button */}
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={() => {
          if (isLastSlide) {
            router.push("/(routes)/login");
          } else if (swiperRef.current) {
            swiperRef.current.scrollBy(1);
          }
        }}
        style={styles.nextButton}
        accessibilityLabel={isLastSlide ? "Get Started" : "Next Slide"}
      >
        <Text style={styles.nextButtonText}>
          {isLastSlide ? "Get Started" : "Next"}
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  progressBarContainer: {
    height: 5,
    width: width - 40,
    backgroundColor: "#eee",
    borderRadius: 3,
    alignSelf: "center",
    marginVertical: 15,
  },
  progressBarFill: {
    height: 5,
    borderRadius: 3,
    backgroundColor: color.lightblue,
  },
  slide: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  curvedBackgroundWrapper: {
    position: "absolute",
    top: -height * 0.4,
    width: width * 1.5,
    height: width * 1.4,
    borderRadius: width * 0.75,
    overflow: "hidden",
    alignSelf: "center",
  },
  curvedBackground: {
    flex: 1,
    borderRadius: width * 0.75,
    shadowOffset: { width: 0, height: 15 },
  },
  image: {
    width: width * 0.9,
    height: height * 0.4,
    marginBottom: 30,
  },
  textContainer: {
    paddingHorizontal: 20,
    alignItems: "center",
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#555",
    marginBottom: 15,
    textAlign: "center",
  },
  description: {
    fontSize: 16,
    color: "#555",
    textAlign: "center",
    lineHeight: 24,
  },
  nextButton: {
    backgroundColor: "#2c81f0ff",
    paddingVertical: 16,
    marginHorizontal: 40,
    borderRadius: 40,
    marginBottom: 40,
    shadowColor: "#69c0f2ff",
    shadowOpacity: 0.5,
    shadowRadius: 15,
    elevation: 8,
  },
  nextButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
    letterSpacing: 0.7,
  },
});
