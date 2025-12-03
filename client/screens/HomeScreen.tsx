import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";
import tw from "twrnc";
import SearchBar from "../components/SearchBar";
import { ScrollView } from "react-native";
import Categories from "../components/Categories";
import FeaturedRow from "../components/FeaturedRow";
import { useAtom } from "jotai";
import { featuredAtom } from "../atoms/featuredAtoms";

export default function HomeScreen() {
  const [featured] = useAtom(featuredAtom);
  return (
    <SafeAreaView style={styles.mainContainer}>
      <StatusBar style="dark" />

      {/* search bar */}
      <SearchBar />

      {/* main */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
      >
        {/* categories */}
        <Categories />

        {/* featured row */}

        {featured.map((featured) => (
          <FeaturedRow key={featured.id} {...featured} />
        ))}

        {featured.map((featured) => (
          <FeaturedRow key={featured.id} {...featured} />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = {
  mainContainer: tw`bg-white h-full`,
};
