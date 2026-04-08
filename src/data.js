export const getDishes = () => {
  const dishes = localStorage.getItem("dishes");
  return JSON.parse(dishes) || [];
};

export const setDishes = (dishes) => {
  localStorage.setItem("dishes", JSON.stringify(dishes));
};

export const getRandomDish = (selectedCategories) => {
  const dishes = getDishes();
  const filteredDishes = dishes.filter((dish) =>
    selectedCategories.some((category) => dish.categoryIds.includes(category)),
  );
  return filteredDishes[Math.floor(Math.random() * filteredDishes.length)];
};

export const setCategories = (categories) => {
  localStorage.setItem("categories", JSON.stringify(categories));
};
