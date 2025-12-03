import { View, TouchableWithoutFeedback, Image, Text } from "react-native";
import { RestaurantsType } from "../data";
import tw from "twrnc";
import { MapPinIcon } from "react-native-heroicons/outline";
import { palette } from "../theme";
import { useNavigation } from "@react-navigation/native";

export default function RestaurantCard(item: RestaurantsType) {
  const navigation = useNavigation();
  const { image, name, stars, reviews, category, address } = item;
  return (
    <TouchableWithoutFeedback
      onPress={() =>
        (navigation as any).navigate("Restaurant", {
          ...item,
        })
      }
    >
      <View style={styles.mainContainer}>
        <Image style={styles.imgBanner} source={image} />
        <View style={styles.contentContainer}>
          <View style={styles.infoContent}>
            <Text style={styles.restName}>{name}</Text>
            <Text style={styles.restCategory}>{category}</Text>
          </View>
          <View style={styles.restDetails}>
            {Array.from({ length: stars }).map((_, idx) => (
              <Image
                key={idx}
                style={styles.restStars}
                source={require("../assets/star.png")}
              />
            ))}
            <Text style={styles.restReviews}>({reviews} reviews)</Text>
          </View>
          <View style={styles.restLocalContainer}>
            <MapPinIcon size={18} color="gray" />
            <Text style={styles.restLocalText}>{address}</Text>
          </View>
          contentDesc: tw`text-gray-500 text-sm -mt-1`,
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = {
  mainContainer: [
    tw`bg-white rounded-3xl shadow-lg mr-4`,
    tw`shadow-[${palette.primary}]`,
  ],
  imgBanner: tw`h-36 w-64 rounded-t-3xl`,
  contentContainer: tw`px-3 pb-4 gap-2`,
  infoContent: tw`flex-row justify-between items-center`,
  restName: tw`text-base font-bold pt-2`,
  restDetails: tw`flex-row items-center gap-1`,
  restStars: tw`h-4 w-4`,
  restReviews: tw`text-sm ml-1`,
  restCategory: tw`pt-2 text-gray-500`,
  restLocalContainer: tw`flex-row items-center gap-1`,
  restLocalText: tw`text-gray-700 text-[13px]`,
};
