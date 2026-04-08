import React, { useState } from "react";
import "./App.css";
import Hero from "./components/Hero";
import CategoryFilter from "./components/CategoryFilter";
import LargeButton from "./components/LargeButton";
import { getDishes, type Dish } from "./dataService";

function App() {
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);
  // Detta state minns vilka piller användaren har klickat på
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const handleToggleCategory = (categoryId: string) => {
    setSelectedCategories(
      (prev) =>
        prev.includes(categoryId)
          ? prev.filter((id) => id !== categoryId) // Avmarkera
          : [...prev, categoryId], // Markera
    );
  };

  const handleRandomDish = () => {
    const allDishes = getDishes();

    // Filtrera fram rätt mat! Om inga piller är valda, ta med alla rätter.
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

      {/* Här skickar vi in datan till filtret så att den slutar klaga! */}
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
                .map((id) => id.charAt(0).toUpperCase() + id.slice(1))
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
}

export default App;
