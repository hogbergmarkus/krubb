import React, { useState } from "react";
import "./App.css";
import HomeView from "./components/HomeView";
import DishesView from "./components/DishesView";

// Definiera exakt vilka vyer som finns
type View = "Home" | "Dishes";

function App() {
  const [currentView, setCurrentView] = useState<View>("Home");

  return (
    <div className="bg-slate-900 min-h-screen flex flex-col items-center">
      {/* Snygg, modern tab-navigering */}
      <nav className="w-full max-w-md mt-8 mb-4 px-4 flex justify-center">
        <div className="bg-slate-800 p-1 rounded-full flex w-full">
          <button
            onClick={() => setCurrentView("Home")}
            className={`flex-1 rounded-full py-2 text-sm font-semibold transition-all ${
              currentView === "Home"
                ? "bg-violet-600 text-white shadow-md"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Hem 🎲
          </button>
          <button
            onClick={() => setCurrentView("Dishes")}
            className={`flex-1 rounded-full py-2 text-sm font-semibold transition-all ${
              currentView === "Dishes"
                ? "bg-violet-600 text-white shadow-md"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Maträtter 📋
          </button>
        </div>
      </nav>

      {/* Rätt vy laddas in här */}
      <main className="w-full flex-1 flex flex-col items-center">
        {currentView === "Home" && <HomeView />}
        {currentView === "Dishes" && <DishesView />}
      </main>
    </div>
  );
}

export default App;
