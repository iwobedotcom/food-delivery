import { Image, Text, TouchableOpacity, View } from "react-native";
import tw from "twrnc";
import MapView, { Marker } from "react-native-maps";
import { StatusBar } from "expo-status-bar";
import { palette } from "../theme";
import { PhoneIcon, XMarkIcon } from "react-native-heroicons/outline";
import { useNavigation } from "@react-navigation/native";

export default function DeliveryScreen() {
  const navigation = useNavigation();
  return (
    <View style={styles.mainContainer}>
      <StatusBar style="dark" />
      <MapView
        initialRegion={{
          latitude: 38.2145602,
          longitude: -85.5324269,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
        style={styles.mapStyles}
        mapType="standard"
      >
        <Marker
          coordinate={{
            latitude: 38.2145602,
            longitude: -85.5324269,
          }}
          title="Papa Johns"
          description="Culpa veniam ipsum cupidatat aliqua non."
          pinColor={palette.primary}
        />
      </MapView>

      <View style={styles.summaryContainer}>
        <View style={styles.summaryContent}>
          <View>
            <Text style={styles.summarySubtitle}>Estimated Arrival</Text>
            <Text style={styles.summaryTitle}>20-30 Minutes</Text>
            <Text style={styles.summaryDesc}>Your order is own its way!</Text>
          </View>
          <Image
            source={require("../assets/delivery-bike.png")}
            style={styles.summaryImage}
          />
        </View>

        <View style={styles.customerContainer}>
          <View style={styles.customerImageContainer}>
            <Image
              source={require("../assets/delivery-bike.png")}
              style={styles.customerAvatar}
            />
          </View>
          <View style={styles.customerDetails}>
            <Text style={styles.customerName}>Chun_li Adam</Text>
            <Text style={styles.customerRider}>Rider Name</Text>
          </View>
          <View style={styles.customerBtnContainer}>
            <TouchableOpacity style={styles.customerBtnLink}>
              <PhoneIcon color={palette.primary} />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => (navigation as any).navigate("Cart")}
              style={styles.customerBtnLink}
            >
              <XMarkIcon color="red" />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = {
  mainContainer: tw`flex-1`,
  mapStyles: tw`flex-1`,
  summaryContainer: tw`rounded-t-[20px] -mt-12 bg-white relative`,
  summaryContent: tw`flex-row justify-between px-5 pt-5`,
  summarySubtitle: tw`text-lg text-gray-700 font-semibold`,
  summaryTitle: tw`text-3xl  font-extrabold text-gray-700`,
  summaryDesc: tw`mt-1 text-gray-700 font-semibold`,
  summaryImage: tw`w-20 h-20`,
  customerContainer: tw`bg-[${palette.primary50}] p-2 flex-row  justify-between items-center rounded-[100px] my-5 mx-2`,
  customerImageContainer: tw`p-1 rounded-full bg-[${palette.primary100}]`,
  customerAvatar: tw`h-16 w-16 rounded-full`,
  customerDetails: tw`flex-1 ml-3`,
  customerName: tw`text-lg font-bold text-white`,
  customerRider: tw`font-semibold text-white`,
  customerBtnContainer: tw`flex-row items-center gap-x-3 mr-3`,
  customerBtnLink: tw`bg-white p-2 rounded-full`,
};
