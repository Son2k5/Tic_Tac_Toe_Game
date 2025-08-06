import React from "react";
import { Type } from "typescript";
import { Player } from "../types/type";
const CalculateWinner = (squares: (string | null)[]): { winner: string | null; line: number[] } => {
    const lines = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
        [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
        [0, 4, 8], [2, 4, 6] // diagonals
    ];

    for (let line of lines) {
        const [a, b, c] = line;
        if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
            return { winner: squares[a], line };
        }
    }
    return { winner: null, line: [] };
};
export default CalculateWinner;