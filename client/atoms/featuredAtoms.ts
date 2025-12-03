import { atom } from "jotai";
import { featured, FeaturedType } from "../data";

export const featuredAtom = atom<FeaturedType[]>(featured);
