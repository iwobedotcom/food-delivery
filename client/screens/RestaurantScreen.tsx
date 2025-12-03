import { View, ScrollView, Image, TouchableOpacity, Text } from "react-native";
import React from "react";
import { useNavigation, useRoute } from "@react-navigation/native";
import tw from "twrnc";
import { RestaurantsType } from "../data";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import { ArrowLeftIcon, MapPinIcon } from "react-native-heroicons/outline";
import { palette } from "../theme";
import DishRow from "../components/DishRow";
import CartIcon from "../components/CartIcon";

export default function RestaurantScreen() {
  const { params } = useRoute();
  const { image, name, stars, reviews, category, address, dishes } =
    params as RestaurantsType;

  const navigation = useNavigation();

  return (
    <View style={styles.mainContainer}>
      <StatusBar style="light" />
      <CartIcon />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.imgContainer}>
          <Image style={styles.imgBanner} source={image} />
          <LinearGradient
            colors={["rgba(0,0,0,0.8)", "transparent"]}
            style={styles.gradientTop}
          />
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <ArrowLeftIcon size={18} color={palette.primary} />
          </TouchableOpacity>
        </View>
        <View style={styles.contentContainer}>
          <View style={styles.infoContainer}>
            <Text style={styles.infoHeading}>{name}</Text>
            <Text style={styles.restCategory}>{category}</Text>
            <View style={styles.restLocalContainer}>
              <MapPinIcon size={18} color="gray" />
              <Text style={styles.restLocalText}>{address}</Text>
            </View>
            <View style={styles.infoRow}>
              <View style={styles.infoInnerRow}>
                {Array.from({ length: stars }).map((_, idx) => (
                  <Image
                    key={idx}
                    style={styles.restStars}
                    source={require("../assets/star.png")}
                  />
                ))}
                <Text style={styles.restReviews}>({reviews} reviews)</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.dishContainer}>
          <Text style={styles.menuHeading}>Menu</Text>
          {dishes.map((dish) => (
            <DishRow key={dish.id} {...dish} />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = {
  mainContainer: tw`bg-white`,
  imgContainer: tw`relative`,
  imgBanner: tw`w-full h-72`,
  gradientTop: tw`absolute top-0 left-0 right-0 h-32`,
  backButton: tw`absolute top-12 left-4 bg-gray-50 p-2 rounded-full shadow`,
  contentContainer: [
    tw`bg-white -mt-12 pt-6`,
    { borderTopLeftRadius: 40, borderTopRightRadius: 40 },
  ],
  infoContainer: tw`px-5`,
  infoHeading: tw`text-2xl font-bold`,
  infoRow: tw`flex-row gap-2 my-1`,
  infoInnerRow: tw`flex-row items-center gap-1`,
  restStars: tw`h-4 w-4`,
  restReviews: tw`text-sm ml-1`,
  restCategory: tw`py-1`,
  restLocalContainer: tw`flex-row items-center gap-1 py-1`,
  restLocalText: tw`text-gray-700 text-[13px]`,
  dishContainer: tw`pt-2 pb-36 px-4`,
  menuHeading: tw`text-xl font-semibold`,
};
