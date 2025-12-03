import { View, TouchableOpacity, Text } from "react-native";
import tw from "twrnc";
import { palette } from "../theme";
import { useNavigation } from "@react-navigation/native";
import { useAtom } from "jotai";
import { cartQuantityAtom, cartTotalAtom } from "../atoms/cartAtoms";

export default function CartIcon() {
  const navigation = useNavigation();

  const [total] = useAtom(cartTotalAtom);
  const [quantity] = useAtom(cartQuantityAtom);

  return (
    <View style={styles.mainContainer}>
      <TouchableOpacity
        style={styles.cartContainer}
        onPress={() => (navigation as any).navigate("Cart")}
      >
        <View style={styles.cartNum}>
          <Text style={styles.cartNumText}>{quantity}</Text>
        </View>
        <Text style={styles.cartText}>View Cart</Text>
        <Text style={styles.cartAmount}>${total.toFixed(2)}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = {
  mainContainer: tw`absolute bottom-5 w-full z-50`,
  cartContainer: tw`flex-row justify-between items-center mx-5 rounded-full p-2 shadow-lg bg-[${palette.primary}]`,
  cartNum: tw`p-2 px-4 rounded-[100px] bg-[${palette.primary50}]`,
  cartNumText: tw`font-bold text-white text-lg`,
  cartText: tw`flex-1 text-center font-bold text-white text-lg`,
  cartAmount: tw`font-bold text-white text-lg pr-2`,
};
