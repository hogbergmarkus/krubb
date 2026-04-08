import React, { useState } from "react";
import { Dish } from "../types";

interface DishFormProps {
  onSubmit: (dish: Dish) => void;
  initialDish?: Dish | null;
}

const DishForm: React.FC<DishFormProps> = ({ onSubmit, initialDish }) => {
  const [title, setTitle] = useState(initialDish?.title || "");
