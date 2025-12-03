import { createStaticNavigation } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../screens/HomeScreen";
import RestaurantScreen from "../screens/RestaurantScreen";
import CartScreen from "../screens/CartScreen";
import OrderPreparingScreen from "../screens/OrderPreparingScreen";
import DeliveryScreen from "../screens/DeliveryScreen";

const AppStack = createNativeStackNavigator({
  screenOptions: {
    // animation: "slide_from_right",
    headerShown: false,
  },
  screens: {
    Home: HomeScreen,
    Restaurant: RestaurantScreen,
    Cart: {
      screen: CartScreen,
      options: {
        presentation: "modal",
      },
    },
    OrderPreparing: OrderPreparingScreen,
    Delivery: DeliveryScreen,
  },
});

export const AppNavigation = createStaticNavigation(AppStack);
