import { View, Image, Text, TouchableOpacity } from "react-native";
import { MinusIcon, PlusIcon } from "react-native-heroicons/outline";
import tw from "twrnc";
import { palette } from "../theme";
import { DishesType } from "../data";
import { useAtom } from "jotai";
import {
  addToCartAtom,
  cartAtom,
  removeFromCartAtom,
  updateQuantityAtom,
} from "../atoms/cartAtoms";

export default function DishRow({
  id,
  description,
  name,
  image,
  price,
}: DishesType) {
  const [cart] = useAtom(cartAtom);
  const [, addToCart] = useAtom(addToCartAtom);
  const [, removeFromCart] = useAtom(removeFromCartAtom);
  const [, updateQuantity] = useAtom(updateQuantityAtom);

  const cartItem = cart.find((item) => item.id === id);
  const quantity = cartItem?.quantity ?? 0;
  return (
    <View style={styles.mainContainer}>
      <Image style={styles.dishImage} source={image} />
      <View style={styles.dishContent}>
        <View style={styles.dishInfo}>
          <Text style={styles.dishName}>{name}</Text>
          <Text style={styles.dishDesc}>{description}</Text>
          <View style={styles.misRow}>
            <Text style={styles.dishPrice}>${price.toFixed(2)}</Text>

            <View style={styles.dishBtnContainer}>
              <TouchableOpacity
                onPress={() => {
                  if (quantity <= 1) {
                    removeFromCart(id);
                  } else {
                    updateQuantity({ id, quantity: quantity - 1 });
                  }
                }}
                style={styles.dishBtnAction}
              >
                <MinusIcon size={15} color="white" />
              </TouchableOpacity>
              <Text style={styles.dishBtnNum}>{quantity}</Text>
              <TouchableOpacity
                onPress={() =>
                  addToCart({ id, name, image, price, description })
                }
                style={styles.dishBtnAction}
              >
                <PlusIcon size={15} color="white" />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = {
  mainContainer: tw`flex-row items-center bg-white p-3 rounded-3xl shadow-2xl shadow-[${palette.primary}] mt-3 mb-3`,
  dishImage: tw`rounded-3xl h-[100px] w-[100px]`,
  dishContent: tw`flex flex-1 gap-3`,
  dishInfo: tw`pl-3`,
  dishName: tw`text-lg font-semibold`,
  dishDesc: tw`text-gray-700`,
  misRow: tw`flex-row justify-between items-center mt-3`,
  dishPrice: tw`text-base font-semibold `,
  dishBtnContainer: tw`flex-row items-center`,
  dishBtnAction: tw`p-1 rounded-full bg-[${palette.primary}]`,
  dishBtnNum: tw`px-3`,
};
