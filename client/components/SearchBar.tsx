import tw from "twrnc";
import {
  AdjustmentsVerticalIcon,
  MagnifyingGlassIcon,
  MapPinIcon,
} from "react-native-heroicons/outline";
import { palette } from "../theme";
import { TextInput, View, Text } from "react-native";

export default function SearchBar() {
  return (
    <View style={styles.searchContainer}>
      <View style={styles.searchContent}>
        <MagnifyingGlassIcon size={25} color="gray" />
        <TextInput placeholder="Restaurants..." style={styles.searchInput} />
        <View style={styles.searchLocal}>
          <MapPinIcon size={20} color="gray" />
          <Text style={styles.searchLocalText}>Abuja, Nigeria</Text>
        </View>
      </View>
      <View style={styles.searchFilter}>
        <AdjustmentsVerticalIcon size={20} color="white" />
      </View>
    </View>
  );
}

const styles = {
  searchContainer: tw`flex-row items-center px-4 py-4`,
  searchContent: tw`flex-row flex-1 items-center px-3 rounded-full border border-gray-300`,
  searchInput: tw`ml-2 flex-1`,
  searchLocal: tw`flex-row items-center border-0 border-l-2 pl-2 border-gray-300`,
  searchLocalText: tw`text-gray-600`,
  searchFilter: [
    tw`p-3 rounded-[100px] ml-2`,
    { backgroundColor: palette.primary },
  ],
};
