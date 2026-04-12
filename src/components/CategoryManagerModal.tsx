import React, { useState, useEffect } from "react";
import {
  getCategories,
  addCategory,
  deleteCategory,
  type Category,
} from "../dataService";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const CategoryManagerModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchInitial = async () => {
      const data = await getCategories();
      setCategories(data.sort((a, b) => a.name.localeCompare(b.name)));
      setIsLoading(false);
    };

    if (isOpen) {
      fetchInitial();
    }
  }, [isOpen]);

  // 2. Denna använder vi när vi trycker på Lägg till / Ta bort knappar
  const reloadCategories = async () => {
    setIsLoading(true);
    const data = await getCategories();
    setCategories(data.sort((a, b) => a.name.localeCompare(b.name)));
    setIsLoading(false);
  };

  if (!isOpen) return null;

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const trimmedName = newCategoryName.trim();
    if (!trimmedName) return;

    const generatedId = trimmedName.toLowerCase().replace(/\s+/g, "-");

    if (
      categories.some(
        (c) =>
          c.id === generatedId ||
          c.name.toLowerCase() === trimmedName.toLowerCase(),
      )
    ) {
      setError("Den här kategorin finns redan!");
      return;
    }

    try {
      await addCategory({ id: generatedId, name: trimmedName });
      setNewCategoryName("");
      await reloadCategories(); // Vi anropar den nya knappen-laddaren
    } catch {
      setError("Något gick fel. Det kan vara en dubblett i databasen.");
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (
      window.confirm(
        `Är du säker på att du vill ta bort "${name}"? Maträtter som har denna kategori kommer tappa den.`,
      )
    ) {
      await deleteCategory(id);
      await reloadCategories(); // Vi anropar den nya knappen-laddaren
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-950 bg-opacity-80 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 w-full max-w-md shadow-2xl">
        <h2 className="text-2xl font-bold text-violet-400 mb-6">
          Hantera Kategorier
        </h2>

        <form onSubmit={handleAdd} className="mb-6">
          <div className="flex gap-2">
            <input
              type="text"
              value={newCategoryName}
              onChange={(e) => setNewCategoryName(e.target.value)}
              placeholder="Ny kategori (t.ex. Veganskt)"
              className="flex-1 bg-slate-800 border border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:border-violet-500"
            />
            <button
              type="submit"
              disabled={!newCategoryName.trim()}
              className="px-4 py-2 bg-violet-600 text-white rounded-lg hover:bg-violet-500 disabled:opacity-50 font-medium transition-colors"
            >
              Lägg till
            </button>
          </div>
          {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
        </form>

        <div className="max-h-64 overflow-y-auto pr-2 mb-6 custom-scrollbar space-y-2">
          {isLoading ? (
            <p className="text-slate-400 text-sm animate-pulse">Laddar...</p>
          ) : categories.length === 0 ? (
            <p className="text-slate-500 text-sm">Inga kategorier hittades.</p>
          ) : (
            categories.map((cat) => (
              <div
                key={cat.id}
                className="flex justify-between items-center bg-slate-800 p-3 rounded-lg border border-slate-700"
              >
                <span className="text-slate-200 font-medium">{cat.name}</span>
                <button
                  onClick={() => handleDelete(cat.id, cat.name)}
                  className="text-red-400 hover:text-red-300 text-sm font-medium px-2 py-1 rounded"
                >
                  Ta bort
                </button>
              </div>
            ))
          )}
        </div>

        <div className="flex justify-end pt-4 border-t border-slate-800">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-lg font-medium text-slate-300 bg-slate-800 hover:bg-slate-700 transition-colors"
          >
            Stäng
          </button>
        </div>
      </div>
    </div>
  );
};

export default CategoryManagerModal;
