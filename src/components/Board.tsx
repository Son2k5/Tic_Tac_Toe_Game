import React from "react";
import Square from "./Square";

interface BoardProps {
    squares: (string | null)[];
    onClick: (i: number) => void;
    winningLine?: number[];
}

const Board: React.FC<BoardProps> = ({ squares, onClick, winningLine = [] }) => {
    const renderSquare = (i: number) => (
        <Square
            key={i}
            value={squares[i]}
            onClick={() => onClick(i)}
            isWinning={winningLine.includes(i)}
        />
    );

    return (
        <div className="grid grid-cols-3 gap-2 w-fit mx-auto">
            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map(renderSquare)}
        </div>
    );
};
export default Board;
