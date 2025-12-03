import { useNavigation } from "@react-navigation/native";
import { useEffect } from "react";
import { View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";
import tw from "twrnc";

export default function OrderPreparingScreen() {
  const translateX = useSharedValue(0);
  const navigation = useNavigation();

  useEffect(() => {
    setTimeout(() => {
      (navigation as any).navigate("Delivery");
    }, 3000);
  }, []);

  useEffect(() => {
    translateX.value = withRepeat(
      withTiming(-100, { duration: 1500 }),
      -1,
      true
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  return (
    <View style={styles.mainContainer}>
      <Animated.Image
        style={[styles.centeredImage, animatedStyle]}
        source={require("../assets/delivery-bike.png")}
      />
    </View>
  );
}

const styles = {
  mainContainer: tw`flex-1 bg-white justify-center items-center`,
  centeredImage: tw`h-48 w-48`,
};
