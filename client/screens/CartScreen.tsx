import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { ArrowLeftIcon, MinusIcon } from "react-native-heroicons/outline";
import tw from "twrnc";
import { palette } from "../theme";
import { useNavigation } from "@react-navigation/native";
import { useAtom } from "jotai";
import {
  cartAtom,
  cartQuantityAtom,
  cartTotalAtom,
  removeFromCartAtom,
  updateQuantityAtom,
} from "../atoms/cartAtoms";

export default function CartScreen() {
  const navigation = useNavigation();

  const [cart] = useAtom(cartAtom);
  const [total] = useAtom(cartTotalAtom);
  const [quantity] = useAtom(cartQuantityAtom);
  const [, updateQuantity] = useAtom(updateQuantityAtom);
  const [, removeFromCart] = useAtom(removeFromCartAtom);

  const deliveryFee = 2;

  return (
    <View style={styles.mainContainer}>
      <View style={styles.topContent}>
        <TouchableOpacity
          onPress={() => (navigation as any).goBack()}
          style={styles.backBtn}
        >
          <Text>
            <ArrowLeftIcon size={18} color="white" />
          </Text>
        </TouchableOpacity>
        <View>
          <Text style={styles.topHeader}>Your Cart</Text>
          <Text style={styles.topTitle}>Papa Johns</Text>
        </View>
      </View>

      <View style={styles.deliveryContainer}>
        <Image
          style={styles.deliveryIcon}
          source={require("../assets/delivery-bike.png")}
        />
        <Text style={styles.deliverySummary}>Deliver in 20-30 minutes</Text>
        <TouchableOpacity>
          <Text style={styles.deliveryChange}>Change</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 50 }}
        style={styles.itemsContainer}
      >
        {cart.map((item) => (
          <View key={item.id} style={styles.dishContainer}>
            <Text style={styles.dishNum}>{item.quantity} x</Text>
            <Image style={styles.dishImage} source={item.image} />
            <Text style={styles.dishName}>{item.name}</Text>
            <Text style={styles.dishPrice}>
              ${(item.price * item.quantity).toFixed(2)}
            </Text>
            <TouchableOpacity
              onPress={() => {
                if (item.quantity <= 1) {
                  removeFromCart(item.id);
                } else {
                  updateQuantity({ id: item.id, quantity: item.quantity - 1 });
                }
              }}
              style={styles.dishMinusBtn}
            >
              <Text>
                <MinusIcon size={15} color="white" />
              </Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>

      <View style={styles.totalContainer}>
        <View style={styles.totalSubTotal}>
          <Text style={styles.subTotalTexts}>Subtotal</Text>
          <Text style={styles.subTotalTexts}>${total.toFixed(2)}</Text>
        </View>
        <View style={styles.totalSubTotal}>
          <Text style={styles.subTotalTexts}>Delivery Fee</Text>
          <Text style={styles.subTotalTexts}>
            ${quantity < 1 ? "0.00" : deliveryFee.toFixed(2)}
          </Text>
        </View>
        <View style={styles.totalSubTotal}>
          <Text style={styles.subTotalTextsBold}>Order Total</Text>
          <Text style={styles.subTotalTextsBold}>
            ${quantity < 1 ? "0.00" : (total + deliveryFee).toFixed(2)}
          </Text>
        </View>

        {cart.length > 0 && (
          <View>
            <TouchableOpacity
              onPress={() => (navigation as any).navigate("OrderPreparing")}
              style={styles.totalBtnContainer}
            >
              <Text style={styles.totalBtn}>Place Order</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = {
  mainContainer: tw`bg-white flex-1 pt-2`,
  topContent: tw`relative py-4 shadow-sm`,
  backBtn: tw`absolute z-10 rounded-full p-1 shadow top-5 left-4 bg-[${palette.primary}]`,
  topHeader: tw`text-center font-bold text-xl`,
  topTitle: tw`text-center text-gray-500`,
  deliveryContainer: tw`bg-[${palette.primary100}] flex-row px-4 py-2 items-center justify-between`,
  deliverySummary: tw`flex-1 pl-6`,
  deliveryIcon: tw`w-16 h-16`,
  deliveryChange: tw`font-bold text-base text-[${palette.primary}]`,
  itemsContainer: tw`bg-white pt-5`,
  dishContainer: tw`flex-row items-center gap-x-3 py-2 px-4 bg-white rounded-[100px] mx-4 mb-3 shadow-md`,
  dishNum: tw`font-bold text-[${palette.primary}]`,
  dishImage: tw`h-14 w-14 rounded-full`,
  dishName: tw`flex-1 font-semibold text-gray-700 text-sm`,
  dishPrice: tw`font-semibold text-sm`,
  dishMinusBtn: tw`p-1 rounded-full bg-[${palette.primary}]`,
  totalContainer: tw`p-6 px-8 rounded-t-[20px] bg-[${palette.primary100}] gap-y-3`,
  totalSubTotal: tw`flex-row justify-between`,
  subTotalTexts: tw`text-gray-700`,
  subTotalTextsBold: tw`text-gray-700 font-extrabold`,
  totalBtnContainer: tw`p-3 rounded-full bg-[${palette.primary}]`,
  totalBtn: tw`text-white text-center font-bold text-base`,
};
