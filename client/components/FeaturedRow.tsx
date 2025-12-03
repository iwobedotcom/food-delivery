import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import tw from "twrnc";
import { palette } from "../theme";
import { FeaturedType } from "../data";
import RestaurantCard from "./RestaurantCard";

export default function FeaturedRow({
  title,
  description,
  restaurants,
}: Omit<FeaturedType, "id">) {
  return (
    <View style={styles.mainContainer}>
      <View style={styles.contentContainer}>
        <View>
          <Text style={styles.contentTitle}>{title}</Text>
          <Text style={styles.contentDesc}>{description}</Text>
        </View>
        <TouchableOpacity>
          <Text style={styles.contentLink}>See All</Text>
        </TouchableOpacity>
      </View>

      {/* card */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 15 }}
        style={styles.scrollContainer}
      >
        {restaurants.map((restaurant) => (
          <RestaurantCard key={restaurant.id} {...restaurant} />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = {
  mainContainer: tw`mt-4`,
  contentContainer: tw`flex-row justify-between items-center px-4`,
  contentTitle: tw`font-bold text-lg`,
  contentDesc: tw`text-gray-500 text-sm -mt-1`,
  contentLink: tw`text-[${palette.primary}] text-base font-semibold`,
  scrollContainer: tw`overflow-visible py-5`,
};
