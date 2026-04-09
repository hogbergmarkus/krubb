export type Category = {
  id: string;
  name: string;
};

export type Dish = {
  id: string;
  title: string;
  categoryIds: string[];
};

const initializeSeedData = () => {
  const categories: Category[] = [
    { id: "fisk", name: "Fisk" },
    { id: "fläsk", name: "Fläsk" },
    { id: "nötkött", name: "Nötkött" },
    { id: "husman", name: "Husman" },
    { id: "pasta", name: "Pasta" },
    { id: "vegetariskt", name: "Vegetariskt" },
    { id: "kyckling", name: "Kyckling" },
  ];

  const dishes: Dish[] = [
    {
      id: "101",
      title: "Köttbullar med potatismos",
      categoryIds: ["husman", "nötkött", "fläsk"],
    },
    {
      id: "102",
      title: "Korv stroganoff med ris",
      categoryIds: ["husman", "fläsk"],
    },
    {
      id: "103",
      title: "Spaghetti Bolognese",
      categoryIds: ["pasta", "nötkött"],
    },
    { id: "104", title: "Tacos", categoryIds: ["nötkött"] },
    { id: "105", title: "Pannkakor", categoryIds: ["husman", "vegetariskt"] },
    { id: "106", title: "Lax i ugn med potatis", categoryIds: ["fisk"] },
    { id: "107", title: "Kycklingcurry", categoryIds: ["kyckling"] },
  ];

  localStorage.setItem("categories", JSON.stringify(categories));
  localStorage.setItem("dishes", JSON.stringify(dishes));

  return { categories, dishes };
};

export const getCategories = (): Category[] => {
  const data = localStorage.getItem("categories");
  if (!data) {
    return initializeSeedData().categories;
  }
  return JSON.parse(data);
};

export const getDishes = (): Dish[] => {
  const data = localStorage.getItem("dishes");
  if (!data) {
    return initializeSeedData().dishes;
  }
  return JSON.parse(data);
};

export const addDish = (dish: Dish) => {
  const currentDishes = getDishes();
  localStorage.setItem("dishes", JSON.stringify([...currentDishes, dish]));
};

export const updateDish = (updatedDish: Dish) => {
  let dishes = getDishes();
  dishes = dishes.map((dish) =>
    dish.id === updatedDish.id ? updatedDish : dish,
  );
  localStorage.setItem("dishes", JSON.stringify(dishes));
};

export const deleteDish = (id: string) => {
  let dishes = getDishes();
  dishes = dishes.filter((dish) => dish.id !== id);
  localStorage.setItem("dishes", JSON.stringify(dishes));
};
