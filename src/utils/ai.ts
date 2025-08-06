import React from "react";
import { Player } from "../types/type";
import Square from "../components/Square";
const winningLines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
    [0, 4, 8], [2, 4, 6], // diagonals
];

const getSmartBotMove = (squares: (string | null)[], bot: Player): number => {
    const player = bot === "X" ? "O" : "X";

    // Convert null to empty string for consistency with your logic
    const squaresAsStrings = squares.map(s => s || "");

    // 1. Try to win - check if bot can win
    for (const [a, b, c] of winningLines) {
        const line = [squaresAsStrings[a], squaresAsStrings[b], squaresAsStrings[c]];
        const indices = [a, b, c];
        if (
            line.filter(val => val === bot).length === 2 &&
            line.includes("")
        ) {
            return indices[line.indexOf("")];
        }
    }

    // 2. Block player from winning
    for (const [a, b, c] of winningLines) {
        const line = [squaresAsStrings[a], squaresAsStrings[b], squaresAsStrings[c]];
        const indices = [a, b, c];
        if (
            line.filter(val => val === player).length === 2 &&
            line.includes("")
        ) {
            return indices[line.indexOf("")];
        }
    }

    // 3. Take center if available
    if (squaresAsStrings[4] === "") return 4;

    // 4. Take corners
    const corners = [0, 2, 6, 8];
    const availableCorners = corners.filter(i => squaresAsStrings[i] === "");
    if (availableCorners.length > 0) {
        return availableCorners[Math.floor(Math.random() * availableCorners.length)];
    }

    // 5. Take any available space
    const empty = squaresAsStrings
        .map((val, idx) => (val === "" ? idx : -1))
        .filter(i => i !== -1);
    return empty.length > 0
        ? empty[Math.floor(Math.random() * empty.length)]
        : -1;
};
export default getSmartBotMove;