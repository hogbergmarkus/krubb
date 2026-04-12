export interface Dish {
  id: string;
  title: string;
  categoryIds: string[];
}

export interface Category {
  id: string;
  name: string;
}

// Adressen till din nya Django-server
const API_URL = import.meta.env.VITE_API_URL;

// --- GET (Hämta) ---
export const getCategories = async (): Promise<Category[]> => {
  try {
    const response = await fetch(`${API_URL}/categories/`);
    if (!response.ok) throw new Error("Kunde inte hämta kategorier");
    return await response.json();
  } catch (error) {
    console.error(error);
    return [];
  }
};

export const getDishes = async (): Promise<Dish[]> => {
  try {
    const response = await fetch(`${API_URL}/dishes/`);
    if (!response.ok) throw new Error("Kunde inte hämta rätter");
    return await response.json();
  } catch (error) {
    console.error(error);
    return [];
  }
};

// --- POST (Skapa) ---
export const addDish = async (dish: Dish): Promise<void> => {
  try {
    await fetch(`${API_URL}/dishes/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dish),
    });
  } catch (error) {
    console.error("Fel vid tillägg:", error);
  }
};

// --- PUT (Uppdatera) ---
export const updateDish = async (dish: Dish): Promise<void> => {
  try {
    await fetch(`${API_URL}/dishes/${dish.id}/`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dish),
    });
  } catch (error) {
    console.error("Fel vid uppdatering:", error);
  }
};

// --- DELETE (Ta bort) ---
export const deleteDish = async (id: string): Promise<void> => {
  try {
    await fetch(`${API_URL}/dishes/${id}/`, {
      method: "DELETE",
    });
  } catch (error) {
    console.error("Fel vid borttagning:", error);
  }
};

// --- KATEGORIER --- //

export const addCategory = async (category: Category): Promise<void> => {
  try {
    const response = await fetch(`${API_URL}/categories/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(category),
    });
    if (!response.ok) throw new Error("Kategorin finns förmodligen redan!");
  } catch (error) {
    console.error("Fel vid tillägg av kategori:", error);
    throw error; // Kasta vidare felet så vi kan varna användaren
  }
};

export const deleteCategory = async (id: string): Promise<void> => {
  try {
    await fetch(`${API_URL}/categories/${id}/`, {
      method: "DELETE",
    });
  } catch (error) {
    console.error("Fel vid borttagning av kategori:", error);
  }
};

// (Valfritt) Om vi vill byta namn på en kategori senare
export const updateCategory = async (category: Category): Promise<void> => {
  try {
    await fetch(`${API_URL}/categories/${category.id}/`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(category),
    });
  } catch (error) {
    console.error("Fel vid uppdatering av kategori:", error);
  }
};
