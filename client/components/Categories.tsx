import { View, ScrollView, TouchableOpacity, Image, Text } from "react-native";
import tw from "twrnc";
import { categories } from "../data";
import { palette } from "../theme";
import { useState } from "react";

export default function Categories() {
  const [activeCategory, setActiveCategory] = useState<number | null>(1);
  return (
    <View style={styles.mainContainer}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 15 }}
        style={styles.scrollContainer}
      >
        {categories.map((category) => {
          const isActive = category.id === activeCategory;
          return (
            <View style={styles.categoryContainer} key={category.id}>
              <TouchableOpacity
                onPress={() => setActiveCategory(category.id)}
                style={[
                  styles.categoryCard,
                  isActive ? tw`bg-[${palette.primary}]` : tw`bg-gray-200`,
                ]}
              >
                <Image source={category.image} style={styles.categoryIcon} />
              </TouchableOpacity>
              <Text
                style={[styles.categoryText, isActive ? tw`font-medium` : tw``]}
              >
                {category.name}
              </Text>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = {
  mainContainer: tw`mt-4`,
  scrollContainer: tw`overflow-visible`,
  categoryContainer: tw`flex justify-center items-center mr-6`,
  categoryCard: tw`p-1 rounded-full shadow`,
  categoryIcon: tw`w-10 h-10`,
  categoryText: tw`text-sm`,
};
