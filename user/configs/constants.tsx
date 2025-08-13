import Images from "../utils/images";

export const slides = [
  {
    id: 0,
    image: Images.a,
    text: "Get Help Fast, Anytime",
    description: "Book the nearest ambulance in just a few taps. Quick, reliable emergency response when every second counts.",
  },
  {
    id: 1,
    image: Images.b,
    text: "Track Your Ambulance Live",
    description: "Know exactly where your ambulance is with real-time location updates and estimated arrival time!",
  },
  {
    id: 2,
    image: Images.c,
    text: "Trusted Medical Professionals",
    description:
      " Our ambulances are staffed with trained personnel to ensure you get the care you need en route!",
  },
];

export const ws = new WebSocket("ws://172.20.10.14:8080");