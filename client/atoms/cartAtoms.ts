import { atom } from "jotai";
import { DishesType } from "../data";

export type CartItem = DishesType & { quantity: number };

export const cartAtom = atom<CartItem[]>([]);

export const addToCartAtom = atom(null, (get, set, dish: DishesType) => {
  const cart = get(cartAtom);
  const existing = cart.find((item) => item.id === dish.id);

  if (existing) {
    // increase quantity
    set(
      cartAtom,
      cart.map((item) =>
        item.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  } else {
    // add new item
    set(cartAtom, [...cart, { ...dish, quantity: 1 }]);
  }
});

export const removeFromCartAtom = atom(null, (get, set, id: number) => {
  set(
    cartAtom,
    get(cartAtom).filter((item) => item.id !== id)
  );
});

export const updateQuantityAtom = atom(null, (get, set, { id, quantity }) => {
  if (quantity <= 0) {
    set(
      cartAtom,
      get(cartAtom).filter((item) => item.id !== id)
    );
    return;
  }

  set(
    cartAtom,
    get(cartAtom).map((item) => (item.id === id ? { ...item, quantity } : item))
  );
});

export const cartTotalAtom = atom((get) => {
  return get(cartAtom).reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
});

export const cartQuantityAtom = atom((get) => {
  return get(cartAtom).reduce((total, item) => total + item.quantity, 0);
});
