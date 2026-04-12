import React, { useState, useEffect } from "react";
import { type Dish, type Category, getCategories } from "../dataService";

interface DishFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (dish: Dish) => void;
  initialDish?: Dish | null;
}

const DishFormModal: React.FC<DishFormModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  initialDish,
}) => {
  // 1. Vi sätter startvärdena direkt här! Om initialDish finns tar vi den titeln, annars blankt ("").
  const [title, setTitle] = useState(initialDish?.title || "");
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    initialDish?.categoryIds || [],
  );

  const [categories, setCategories] = useState<Category[]>([]);
  // Vi börjar på true, så slipper vi sätta den till true inuti useEffecten
  const [isLoadingCategories, setIsLoadingCategories] = useState(true);

  // ---> Den bråkiga useEffecten är nu helt borttagen! <---

  // Hämta listan med tillgängliga kategorier från Django
  useEffect(() => {
    const fetchCats = async () => {
      const fetchedCategories = await getCategories();
      setCategories(fetchedCategories);
      setIsLoadingCategories(false); // Sätts bara en gång, när laddningen är klar
    };

    if (isOpen) {
      fetchCats();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleCategoryToggle = (categoryId: string) => {
    setSelectedCategories((prev) =>
      prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId],
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const dishData: Dish = {
      // Om det är en ny rätt skapar vi ett ID i frontend (som vi bestämde tidigare), annars behåller vi det gamla
      id: initialDish?.id || Date.now().toString(),
      title: title.trim(),
      categoryIds: selectedCategories,
    };

    onSubmit(dishData);
  };

  return (
    <div className="fixed inset-0 bg-slate-950 bg-opacity-80 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 w-full max-w-md shadow-2xl">
        <h2 className="text-2xl font-bold text-violet-400 mb-6">
          {initialDish ? "Redigera maträtt" : "Lägg till ny maträtt"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Vad heter rätten?
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-colors"
              placeholder="T.ex. Lasagne"
              autoFocus
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-3">
              Välj kategorier
            </label>

            {/* Visa en laddsnurra medan vi väntar på kategorierna */}
            {isLoadingCategories ? (
              <p className="text-slate-400 text-sm animate-pulse">
                Laddar kategorier...
              </p>
            ) : categories.length === 0 ? (
              <p className="text-yellow-500 text-sm">
                Inga kategorier hittades i databasen!
              </p>
            ) : (
              <div className="grid grid-cols-2 gap-3 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
                {categories.map((category) => (
                  <label
                    key={category.id}
                    className={`flex items-center p-3 rounded-lg border cursor-pointer transition-all ${
                      selectedCategories.includes(category.id)
                        ? "bg-violet-600 border-violet-500 text-white shadow-md"
                        : "bg-slate-800 border-slate-700 text-slate-300 hover:border-slate-500 hover:bg-slate-750"
                    }`}
                  >
                    <input
                      type="checkbox"
                      className="hidden"
                      checked={selectedCategories.includes(category.id)}
                      onChange={() => handleCategoryToggle(category.id)}
                    />
                    <span className="text-sm font-medium">{category.name}</span>
                  </label>
                ))}
              </div>
            )}
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-lg font-medium text-slate-300 bg-slate-800 hover:bg-slate-700 transition-colors"
            >
              Avbryt
            </button>
            <button
              type="submit"
              disabled={!title.trim() || isLoadingCategories}
              className="px-5 py-2.5 rounded-lg font-medium text-white bg-violet-600 hover:bg-violet-500 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-violet-900/20 transition-all"
            >
              {initialDish ? "Spara ändringar" : "Lägg till rätt"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DishFormModal;
