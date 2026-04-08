import { getDishes, setDishes } from "./data";

const initialDishes = [
  {
    id: "1",
    title: "Köttbullar med potatismos",
    categoryIds: ["Husman", "Nötkött", "Fläsk"],
  },
  {
    id: "2",
    title: "Korv stroganoff med ris",
    categoryIds: ["Husman", "Fläsk"],
  },
  {
    id: "3",
    title: "Spaghetti Bolognese",
    categoryIds: ["Pasta", "Nötkött"],
  },
  {
    id: "4",
    title: "Tacos",
    categoryIds: ["Nötkött"],
  },
  {
    id: "5",
    title: "Pannkakor",
    categoryIds: ["Husman", "Vegetariskt"],
  },
  {
    id: "6",
    title: "Lax i ugn med potatis",
    categoryIds: ["Fisk"],
  },
  {
    id: "7",
    title: "Kycklingcurry",
    categoryIds: ["Kyckling"],
  },
];

if (getDishes().length === 0) {
  setDishes(initialDishes);
}
