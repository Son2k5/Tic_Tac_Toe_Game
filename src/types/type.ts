export type Player = "X" | "O";

export interface GameState {
    squares: (string | null)[];
    xIsNext: boolean;
    stepNumber: number;

}
export interface Score {
    X: number;
    O: number;
    Draws: number;
    [key: string]: number;
}