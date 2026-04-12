import React, { useState, useEffect } from "react";
import { getCategories, type Category } from "../dataService";

interface CategoryFilterProps {
  selectedCategories: string[];
  onToggleCategory: (category: string) => void;
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({
  selectedCategories,
  onToggleCategory,
}) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Hämta kategorierna från Django när komponenten laddas
  useEffect(() => {
    const fetchCats = async () => {
      const data = await getCategories();
      setCategories(data);
      setIsLoading(false);
    };
    fetchCats();
  }, []);

  if (isLoading) {
    return (
      <div className="flex justify-center mb-8">
        <p className="text-slate-400 text-sm animate-pulse">Laddar filter...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-2 justify-center mb-8">
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => onToggleCategory(category.id)}
          className={`px-4 py-2 rounded-full font-medium transition-all duration-200 ${
            selectedCategories.includes(category.id)
              ? "bg-violet-600 text-white shadow-lg shadow-violet-900/50 scale-105"
              : "bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700"
          }`}
        >
          {category.name}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
