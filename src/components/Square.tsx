import React from "react";

interface SquareProps {
    value: string | null;
    onClick: () => void;
    isWinning?: boolean;
}

const Square: React.FC<SquareProps> = ({ value, onClick, isWinning = false }) => {
    return (
        <button
            className={`w-20 h-20 bg-white dark:bg-gray-700 border-2 border-gray-300 dark:border-gray-600 
        text-4xl font-bold rounded-lg shadow-md hover:shadow-lg transition-all duration-200
        ${isWinning ? 'bg-green-200 dark:bg-green-800' : 'hover:bg-gray-50 dark:hover:bg-gray-600'}
        ${value === 'X' ? 'text-blue-600' : 'text-red-600'}
      `}
            onClick={onClick}
        >
            {value}
        </button>
    );
};
export default Square;