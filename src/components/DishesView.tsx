import React, { useState, useEffect } from "react";
import {
  getDishes,
  addDish,
  updateDish,
  deleteDish,
  type Dish,
} from "../dataService";
import DishFormModal from "./DishFormModal";
import CategoryManagerModal from "./CategoryManagerModal"; // Import för den nya modalen!

const DishesView: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false); // State för kategori-modalen
  const [editingDish, setEditingDish] = useState<Dish | null>(null);

  useEffect(() => {
    const fetchInitial = async () => {
      const data = await getDishes();
      setDishes(data);
      setIsLoading(false);
    };

    fetchInitial();
  }, []);

  const reloadDishes = async () => {
    setIsLoading(true);
    const data = await getDishes();
    setDishes(data);
    setIsLoading(false);
  };

  const filteredDishes = dishes.filter((dish) =>
    dish.title.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const handleOpenAdd = () => {
    setEditingDish(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (dish: Dish) => {
    setEditingDish(dish);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Är du säker på att du vill ta bort den här rätten?")) {
      await deleteDish(id);
      await reloadDishes();
    }
  };

  const handleSubmit = async (dishData: Dish) => {
    if (editingDish) {
      await updateDish(dishData);
    } else {
      await addDish(dishData);
    }
    setIsModalOpen(false);
    await reloadDishes();
  };

  return (
    <div className="w-full max-w-2xl px-4 flex flex-col items-center relative h-full">
      {/* Sökfält och knapp för att hantera kategorier bredvid varandra */}
      <div className="w-full flex flex-col sm:flex-row gap-3 mb-6">
        <input
          type="text"
          placeholder="Sök efter maträtter..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 p-4 bg-slate-800 text-white border border-slate-700 rounded-xl focus:outline-none focus:border-violet-500 shadow-sm transition-colors"
        />
        <button
          onClick={() => setIsCategoryModalOpen(true)}
          className="px-5 py-4 bg-slate-800 border border-slate-700 text-slate-300 rounded-xl hover:bg-slate-700 hover:text-white transition-colors whitespace-nowrap font-medium"
        >
          📁 Hantera Kategorier
        </button>
      </div>

      <div className="w-full space-y-3 pb-32">
        {isLoading ? (
          <p className="text-violet-400 text-center py-8 animate-pulse font-medium">
            Hämtar rätter från servern...
          </p>
        ) : filteredDishes.length === 0 ? (
          <p className="text-slate-400 text-center py-8">
            {searchTerm
              ? "Hittade inga rätter som matchar sökningen."
              : "Här var det tomt! Lägg till en ny rätt."}
          </p>
        ) : (
          filteredDishes.map((dish) => (
            <div
              key={dish.id}
              className="bg-slate-800 p-5 rounded-xl border border-slate-700 shadow-sm flex flex-col sm:flex-row justify-between sm:items-center group gap-4"
            >
              <div>
                <h3 className="text-lg font-bold text-slate-100">
                  {dish.title}
                </h3>
                <p className="text-sm text-slate-400 mt-1">
                  {dish.categoryIds
                    .map((id) => id.charAt(0).toUpperCase() + id.slice(1))
                    .join(", ")}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleOpenEdit(dish)}
                  className="text-slate-300 bg-slate-700 hover:bg-violet-600 hover:text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
                >
                  Redigera
                </button>
                <button
                  onClick={() => handleDelete(dish.id)}
                  className="text-slate-300 bg-slate-700 hover:bg-red-600 hover:text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
                >
                  Ta bort
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <button
        onClick={handleOpenAdd}
        className="fixed bottom-8 right-8 w-16 h-16 bg-violet-600 rounded-full flex items-center justify-center text-white text-4xl font-light shadow-xl shadow-violet-900/50 hover:bg-violet-500 hover:scale-105 transition-all"
      >
        +
      </button>

      {/* Rutan för att lägga till/redigera maträtter */}
      {isModalOpen && (
        <DishFormModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleSubmit}
          initialDish={editingDish}
        />
      )}

      {/* Rutan för att hantera kategorier */}
      <CategoryManagerModal
        isOpen={isCategoryModalOpen}
        onClose={() => setIsCategoryModalOpen(false)}
      />
    </div>
  );
};

export default DishesView;
