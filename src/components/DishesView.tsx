import React, { useState } from "react";
import {
  getDishes,
  addDish,
  updateDish,
  deleteDish,
  type Dish,
} from "../dataService";
import DishFormModal from "./DishFormModal";

const DishesView: React.FC = () => {
  const [dishes, setDishes] = useState<Dish[]>(getDishes());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingDish, setEditingDish] = useState<Dish | null>(null);

  const handleAddDish = () => {
    setIsModalOpen(true);
    setEditingDish(null);
  };

  const handleEditDish = (dish: Dish) => {
    setIsModalOpen(true);
    setEditingDish(dish);
  };

  const handleSubmitDish = (newDish: Dish) => {
    if (editingDish) {
      updateDish(newDish);
    } else {
      addDish(newDish);
    }
    setIsModalOpen(false);
    setDishes(getDishes());
  };

  const handleDeleteDish = (id: string) => {
    deleteDish(id);
    setDishes(getDishes());
  };

  return (
    <div className="bg-slate-900 min-h-screen flex flex-col items-center">
      <h1 className="text-4xl font-bold text-violet-600 mt-8">Maträtter</h1>
      <button
        onClick={handleAddDish}
        className="fixed bottom-20 right-4 rounded-full p-4 bg-violet-600 hover:bg-violet-500 text-white shadow-lg"
      >
        +
      </button>

      {dishes.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 p-8">
          {dishes.map((dish) => (
            <div
              key={dish.id}
              className="bg-slate-800 rounded-lg p-4 space-y-2"
            >
              <h2 className="text-xl font-bold text-violet-400">
                {dish.title}
              </h2>
              <p className="text-slate-300">
                <span className="font-semibold text-slate-400">
                  Kategorier:
                </span>{" "}
                {dish.categoryIds
                  .map((id) => id.charAt(0).toUpperCase() + id.slice(1))
                  .join(", ")}
              </p>
              <div className="flex justify-end gap-3 pt-4">
                <button
                  onClick={() => handleEditDish(dish)}
                  className="rounded-lg px-5 py-2 text-white bg-violet-600 hover:bg-violet-500 font-medium transition-colors"
                >
                  Redigera
                </button>
                <button
                  onClick={() => handleDeleteDish(dish.id)}
                  className="rounded-lg px-5 py-2 text-white bg-red-600 hover:bg-red-500 font-medium transition-colors"
                >
                  Ta bort
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-slate-300 mt-12">
          Här var det tomt! Lägg till din första maträtt.
        </p>
      )}

      <DishFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmitDish}
        initialDish={editingDish}
      />
    </div>
  );
};

export default DishesView;
