export type CategoryType = {
  id: number;
  name: string;
  image: any;
};
export const categories: CategoryType[] = [
  {
    id: 1,
    name: "Noddles",
    image: require("../assets/images/categories/spagetti.png"),
  },
  {
    id: 2,
    name: "Pizzas",
    image: require("../assets/images/categories/pizza.png"),
  },
  {
    id: 3,
    name: "Cakes",
    image: require("../assets/images/categories/cupcake.png"),
  },
  {
    id: 4,
    name: "Drinks",
    image: require("../assets/images/categories/drink.png"),
  },
  {
    id: 5,
    name: "Snacks",
    image: require("../assets/images/categories/hamburger.png"),
  },
  {
    id: 6,
    name: "Fishes",
    image: require("../assets/images/categories/fish.png"),
  },
  {
    id: 7,
    name: "Takeout",
    image: require("../assets/images/categories/takeout.png"),
  },
];

export type DishesType = {
  id: number;
  name: string;
  description: string;
  price: number;
  image: any;
};

export type RestaurantsType = {
  id: number;
  name: string;
  image: any;
  description: string;
  lng: number;
  lat: number;
  address: string;
  stars: number;
  reviews: string;
  category: string;
  dishes: DishesType[];
};

export type FeaturedType = {
  id: number;
  title: string;
  description: string;
  restaurants: RestaurantsType[];
};

export const featured: FeaturedType[] = [
  {
    id: 1,
    title: "Hot and Spicy",
    description: "Soft and tender fried chicken",
    restaurants: [
      {
        id: 1,
        name: "Papa Johns",
        image: require("../assets/images/restaurants/1.png"),
        description: "Hot and spicy pizzas",
        lng: 38.2145602,
        lat: -85.5324269,
        address: "434 Second Street, London",
        stars: 4,
        reviews: "4.4k",
        category: "Fast Food",
        dishes: [
          {
            id: 1,
            name: "Pizza",
            description: "Consequat enim eiusmod in qui.",
            price: 10,
            image: require("../assets/images/dishes/3.jpeg"),
          },
          {
            id: 2,
            name: "Pizza",
            description: "Consequat enim eiusmod in qui.",
            price: 10,
            image: require("../assets/images/dishes/1.jpeg"),
          },
          {
            id: 3,
            name: "Pizza",
            description: "Consequat enim eiusmod in qui.",
            price: 10,
            image: require("../assets/images/dishes/2.jpeg"),
          },
          {
            id: 4,
            name: "Pizza",
            description: "Consequat enim eiusmod in qui.",
            price: 10,
            image: require("../assets/images/dishes/4.jpeg"),
          },
        ],
      },
      {
        id: 2,
        name: "Dima Prop",
        image: require("../assets/images/restaurants/2.png"),
        description: "Hot and spicy pizzas",
        lng: 38.2145602,
        lat: -85.5324269,
        address: "434 Second Street, London",
        stars: 3,
        reviews: "4.4k",
        category: "Fast Food",
        dishes: [
          {
            id: 1,
            name: "Pizza",
            description: "Consequat enim eiusmod in qui.",
            price: 10,
            image: require("../assets/images/dishes/3.jpeg"),
          },
          {
            id: 2,
            name: "Pizza",
            description: "Consequat enim eiusmod in qui.",
            price: 10,
            image: require("../assets/images/dishes/1.jpeg"),
          },
          {
            id: 3,
            name: "Pizza",
            description: "Consequat enim eiusmod in qui.",
            price: 10,
            image: require("../assets/images/dishes/2.jpeg"),
          },
          {
            id: 4,
            name: "Pizza",
            description: "Consequat enim eiusmod in qui.",
            price: 10,
            image: require("../assets/images/dishes/4.jpeg"),
          },
        ],
      },
      {
        id: 3,
        name: "Soca Prop",
        image: require("../assets/images/restaurants/3.png"),
        description: "Hot and spicy pizzas",
        lng: 38.2145602,
        lat: -85.5324269,
        address: "434 Second Street, London",
        stars: 2,
        reviews: "4.4k",
        category: "Fast Food",
        dishes: [
          {
            id: 1,
            name: "Pizza",
            description: "Consequat enim eiusmod in qui.",
            price: 10,
            image: require("../assets/images/dishes/3.jpeg"),
          },
          {
            id: 2,
            name: "Pizza",
            description: "Consequat enim eiusmod in qui.",
            price: 10,
            image: require("../assets/images/dishes/1.jpeg"),
          },
          {
            id: 3,
            name: "Pizza",
            description: "Consequat enim eiusmod in qui.",
            price: 10,
            image: require("../assets/images/dishes/2.jpeg"),
          },
          {
            id: 4,
            name: "Pizza",
            description: "Consequat enim eiusmod in qui.",
            price: 10,
            image: require("../assets/images/dishes/4.jpeg"),
          },
        ],
      },
      {
        id: 4,
        name: "Rema Prop",
        image: require("../assets/images/restaurants/4.png"),
        description: "Hot and spicy pizzas",
        lng: 38.2145602,
        lat: -85.5324269,
        address: "434 Second Street, London",
        stars: 5,
        reviews: "4.4k",
        category: "Fast Food",
        dishes: [
          {
            id: 1,
            name: "Pizza",
            description: "Consequat enim eiusmod in qui.",
            price: 10,
            image: require("../assets/images/dishes/3.jpeg"),
          },
          {
            id: 2,
            name: "Pizza",
            description: "Consequat enim eiusmod in qui.",
            price: 10,
            image: require("../assets/images/dishes/1.jpeg"),
          },
          {
            id: 3,
            name: "Pizza",
            description: "Consequat enim eiusmod in qui.",
            price: 10,
            image: require("../assets/images/dishes/2.jpeg"),
          },
          {
            id: 4,
            name: "Pizza",
            description: "Consequat enim eiusmod in qui.",
            price: 10,
            image: require("../assets/images/dishes/4.jpeg"),
          },
        ],
      },
    ],
  },
];
