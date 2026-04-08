import React from "react";
import ReactDOM from "react-dom";
import "./index.css";
import "./seedData";
import Hero from "./components/Hero";
import CategoryFilter from "./components/CategoryFilter";
import LargeButton from "./components/LargeButton";

import React, { useState } from "react";
import ReactDOM from "react-dom";
import "./index.css";
import "./seedData";
import Hero from "./components/Hero";
import CategoryFilter from "./components/CategoryFilter";
import LargeButton from "./components/LargeButton";
import { getRandomDish } from "./data";

function App() {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [randomDish, setRandomDish] = useState(null);

  const handleCategoryChange = (category) => {
    if (selectedCategories.includes(category)) {
      setSelectedCategories(selectedCategories.filter((c) => c !== category));
    } else {
      setSelectedCategories([...selectedCategories, category]);
    }
  };

  const handleRollDish = () => {
    setRandomDish(getRandomDish(selectedCategories));
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <Hero />
      <CategoryFilter
        selectedCategories={selectedCategories}
        onCategoryChange={handleCategoryChange}
      />
      <LargeButton onClick={handleRollDish} />
      {randomDish && (
        <div className="mt-8 p-4 rounded-lg bg-slate-800 text-white">
          <h2 className="text-xl font-bold">Slumpad rätt:</h2>
          <p>{randomDish.title}</p>
          <p>Kategorier: {randomDish.categoryIds.join(", ")}</p>
        </div>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
