import React, { useState } from "react";
import { getCategories, type Dish } from "../dataService";

interface DishFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (dish: Dish) => void;
  initialDish: Dish | null; // <-- Här är den fixade typen!
}

const DishFormModal: React.FC<DishFormModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  initialDish,
}) => {
  const [title, setTitle] = useState(initialDish ? initialDish.title : "");
  const [categoryIds, setCategoryIds] = useState<string[]>(
    initialDish ? initialDish.categoryIds : [],
  );
  const categories = getCategories();

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newDish: Dish = {
      id: initialDish?.id || crypto.randomUUID(),
      title,
      categoryIds,
    };
    onSubmit(newDish);
  };

  return (
    <div className="fixed inset-0 bg-slate-900 bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-slate-800 text-white rounded-xl p-8 space-y-6 max-w-md w-full shadow-2xl border border-slate-700 relative">
        <h2 className="text-3xl font-bold text-violet-400">
          {initialDish ? "Redigera Maträtt" : "Lägg till Maträtt"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Titel-fältet */}
          <div>
            <label
              htmlFor="title"
              className="block text-slate-300 font-medium mb-2"
            >
              Titel
            </label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="bg-slate-900 border border-slate-700 text-white rounded-lg px-4 py-3 w-full focus:outline-none focus:border-violet-500 shadow-sm"
              placeholder="T.ex. Lasagne"
            />
          </div>

          {/* Kategorier-fältet */}
          <div>
            <label className="block text-slate-300 font-medium mb-2">
              Kategorier
            </label>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <label
                  key={category.id}
                  className={`cursor-pointer px-4 py-2 rounded-full border text-sm transition-all ${
                    categoryIds.includes(category.id)
                      ? "bg-violet-600 border-violet-500 text-white"
                      : "bg-slate-900 border-slate-700 text-slate-400 hover:text-white hover:border-slate-500"
                  }`}
                >
                  <input
                    type="checkbox"
                    className="hidden"
                    value={category.id}
                    checked={categoryIds.includes(category.id)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setCategoryIds([...categoryIds, category.id]);
                      } else {
                        setCategoryIds(
                          categoryIds.filter((id) => id !== category.id),
                        );
                      }
                    }}
                  />
                  {category.name.charAt(0).toUpperCase() +
                    category.name.slice(1)}
                </label>
              ))}
            </div>
          </div>

          {/* Knappar (Sparat & Stäng) */}
          <div className="flex justify-end gap-3 pt-6 mt-6 border-t border-slate-700">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg px-5 py-2 text-white bg-slate-700 hover:bg-slate-600 font-medium transition-colors"
            >
              Avbryt
            </button>
            <button
              type="submit"
              className="rounded-lg px-5 py-2 text-white bg-violet-600 hover:bg-violet-500 font-medium transition-colors shadow-lg"
            >
              Spara Maträtt
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DishFormModal;
