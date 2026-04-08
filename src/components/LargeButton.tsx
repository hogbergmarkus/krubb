import React from "react";

interface LargeButtonProps {
  onClick: () => void;
  label: string;
}

const LargeButton = ({ onClick, label }: LargeButtonProps) => {
  return (
    <button
      onClick={onClick}
      className="bg-violet-600 hover:bg-violet-500 text-white font-bold py-4 px-8 rounded-xl mt-4"
    >
      {label}
    </button>
  );
};

export default LargeButton;
