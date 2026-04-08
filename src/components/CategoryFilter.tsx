import React from "react";
import { getCategories, type Category } from "../dataService";

interface Props {
  selectedCategories: string[];
  onToggleCategory: (categoryId: string) => void;
}

const CategoryFilter: React.FC<Props> = ({
  selectedCategories,
  onToggleCategory,
}) => {
  const categories = getCategories();

  return (
    <div className="flex flex-wrap justify-center gap-3 my-8 max-w-2xl px-4">
      {categories.map((category: Category) => (
        <button
          key={category.id}
          onClick={() => onToggleCategory(category.id)}
          className={`rounded-full px-5 py-2 text-sm font-semibold transition-all ${
            selectedCategories.includes(category.id)
              ? "bg-violet-600 text-white shadow-lg shadow-violet-500/40 scale-105"
              : "bg-slate-700 text-slate-300 hover:bg-slate-600"
          }`}
        >
          {category.name}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
