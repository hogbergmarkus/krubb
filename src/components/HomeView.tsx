import React, { useState } from "react";
import Hero from "./Hero";
import CategoryFilter from "./CategoryFilter";
import LargeButton from "./LargeButton";
import { getDishes, type Dish } from "../dataService";

const HomeView: React.FC = () => {
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const handleToggleCategory = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category],
    );
  };

  // LÄGG TILL ASYNC HÄR:
  const handleRandomDish = async () => {
    // LÄGG TILL AWAIT HÄR:
    const allDishes = await getDishes();

    const filteredDishes =
      selectedCategories.length > 0
        ? allDishes.filter((dish) =>
            dish.categoryIds.some((id) => selectedCategories.includes(id)),
          )
        : allDishes;

    if (filteredDishes.length > 0) {
      const randomIndex = Math.floor(Math.random() * filteredDishes.length);
      setSelectedDish(filteredDishes[randomIndex]);
    } else {
      alert("Hoppsan! Inga rätter matchar dina valda kategorier.");
    }
  };

  const closeModal = () => {
    setSelectedDish(null);
  };

  return (
    <div className="bg-slate-900 min-h-screen flex flex-col items-center">
      <Hero />
      <CategoryFilter
        selectedCategories={selectedCategories}
        onToggleCategory={handleToggleCategory}
      />
      <LargeButton onClick={handleRandomDish} label="Vad ska vi äta? 🎲" />

      {selectedDish && (
        <div className="fixed inset-0 bg-slate-900 bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 text-white rounded-xl p-8 space-y-4 max-w-md w-full shadow-2xl border border-slate-700 relative">
            <h2 className="text-3xl font-bold text-violet-400">
              {selectedDish.title}
            </h2>
            <p className="text-slate-300">
              <span className="font-semibold text-slate-400">Kategorier:</span>{" "}
              {selectedDish.categoryIds
                .map((id: string) => id.charAt(0).toUpperCase() + id.slice(1))
                .join(", ")}
            </p>
            <div className="flex justify-end gap-3 pt-4">
              <button
                onClick={handleRandomDish}
                className="rounded-lg px-5 py-2 text-white bg-violet-600 hover:bg-violet-500 font-medium transition-colors"
              >
                Slumpa igen 🎲
              </button>
              <button
                onClick={closeModal}
                className="rounded-lg px-5 py-2 text-white bg-slate-700 hover:bg-slate-600 font-medium transition-colors"
              >
                Stäng
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HomeView;
