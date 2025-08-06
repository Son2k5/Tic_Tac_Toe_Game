import React, { useState, useEffect, useRef } from 'react';
import Board from './components/Board';
import GetSmartBotMove from './utils/ai';
import { GameState, Score, Player } from './types/type';
import CalculateWinner from './utils/winner';
import './App.css';

function App() {
  const [startingPlayer, setStartingPlayer] = useState<"X" | "O">("X");
  const [history, setHistory] = useState<GameState[]>([
    { squares: Array(9).fill(null), xIsNext: startingPlayer === "X", stepNumber: 0 },
  ]);
  const [stepNumber, setStepNumber] = useState(0);
  const [vsBot, setVsBot] = useState(true);
  const [score, setScore] = useState<Score>({ X: 0, O: 0, Draws: 0 });
  const [darkMode, setDarkMode] = useState(false);
  const [historyLog, setHistoryLog] = useState<string[]>([]);
  const [playerSymbol, setPlayerSymbol] = useState<"X" | "O">("X");
  const processedSteps = useRef<Set<number>>(new Set());

  const current = history[stepNumber];
  const { winner, line: winningLine } = CalculateWinner(current.squares);
  const isDraw = !winner && current.squares.every(Boolean);

  // Dark mode toggle
  useEffect(() => {
    const html = document.documentElement;
    darkMode ? html.classList.add("dark") : html.classList.remove("dark");
  }, [darkMode]);

  // Bot move
  useEffect(() => {
    const bot: Player = playerSymbol === "X" ? "O" : "X";
    const isBotTurn = current.xIsNext !== (playerSymbol === "X");
    const isBoardFull = current.squares.every(Boolean);

    if (vsBot && !winner && isBotTurn && !isBoardFull) {
      const timeoutId = setTimeout(() => {
        const botMove = GetSmartBotMove(current.squares, bot);
        handleClick(botMove);
      }, 500); // Small delay to make bot moves feel more natural

      return () => clearTimeout(timeoutId);
    }
  }, [vsBot, winner, current, playerSymbol]);

  // Handle game results
  useEffect(() => {
    const currentSquares = history[stepNumber].squares;
    const { winner: result } = CalculateWinner(currentSquares);

    // Skip if already processed
    if (processedSteps.current.has(stepNumber)) return;

    if (result) {
      setScore(prev => ({ ...prev, [result]: prev[result] + 1 }));

      let winnerName = `Player ${result}`;
      if (vsBot) {
        const playerSymbolForThisGame = history[0].xIsNext ? "X" : "O";
        winnerName = result === playerSymbolForThisGame ? "🧑 You" : "🤖 Bot";
      }

      setHistoryLog(prev => [...prev, `🏆 ${winnerName} won at step ${stepNumber}`]);
    } else if (currentSquares.every(Boolean)) {
      setScore(prev => ({ ...prev, Draws: prev.Draws + 1 }));
      setHistoryLog(prev => [...prev, `🤝 Draw at step ${stepNumber}`]);
    }

    processedSteps.current.add(stepNumber);
  }, [history, stepNumber, vsBot]);

  // Handle click
  const handleClick = (i: number) => {
    const past = history.slice(0, stepNumber + 1);
    const squares = [...current.squares];
    if (CalculateWinner(squares).winner || squares[i] || squares.every(Boolean)) return;

    squares[i] = current.xIsNext ? "X" : "O";
    const newState: GameState = {
      squares,
      xIsNext: !current.xIsNext,
      stepNumber: past.length,
    };
    setHistory([...past, newState]);
    setStepNumber(past.length);
  };

  const jumpTo = (step: number) => setStepNumber(step);

  const resetGame = () => {
    const nextStartingPlayer = startingPlayer === "X" ? "O" : "X";
    setStartingPlayer(nextStartingPlayer);
    setPlayerSymbol(nextStartingPlayer);
    setHistory([{ squares: Array(9).fill(null), xIsNext: nextStartingPlayer === "X", stepNumber: 0 }]);
    setStepNumber(0);
    processedSteps.current.clear();
  };

  const resetAll = () => {
    setStartingPlayer("X");
    setPlayerSymbol("X");
    setScore({ X: 0, O: 0, Draws: 0 });
    setHistoryLog([]);
    setHistory([{ squares: Array(9).fill(null), xIsNext: true, stepNumber: 0 }]);
    setStepNumber(0);
    processedSteps.current.clear();
  };

  // Game status message
  const getStatusMessage = () => {
    if (winner) {
      if (vsBot) {
        const playerWon = winner === playerSymbol;
        return playerWon ? "🎉 You won!" : "🤖 Bot won!";
      }
      return `🏆 Player ${winner} wins!`;
    }
    if (isDraw) return "🤝 It's a draw!";

    if (vsBot) {
      const isPlayerTurn = current.xIsNext === (playerSymbol === "X");
      return isPlayerTurn ? `Your turn (${playerSymbol})` : `Bot's turn (${playerSymbol === "X" ? "O" : "X"})`;
    }
    return `Next player: ${current.xIsNext ? "X" : "O"}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 text-gray-900 dark:text-gray-100 p-4 transition-colors duration-300">
      <div className="max-w-lg mx-auto">
        <h1 className="text-4xl font-bold text-center mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Tic Tac Toe
        </h1>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 mb-6">
          <Board squares={current.squares} onClick={handleClick} winningLine={winningLine} />

          <div className="text-center mt-6">
            <div className="text-xl font-semibold mb-2">{getStatusMessage()}</div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Next game starts with: <span className="font-semibold">{startingPlayer}</span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-6">
          <button
            onClick={resetGame}
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-6 py-2 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
          >
            🔄 Play Again
          </button>
          <button
            onClick={resetAll}
            className="bg-red-500 hover:bg-red-600 text-white font-semibold px-6 py-2 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
          >
            🗑️ Reset All
          </button>
          <button
            onClick={() => setVsBot(v => !v)}
            className="bg-purple-500 hover:bg-purple-600 text-white font-semibold px-6 py-2 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
          >
            {vsBot ? "👥 2 Players" : "🤖 vs Bot"}
          </button>
          <button
            onClick={() => setDarkMode(d => !d)}
            className="bg-gray-600 hover:bg-gray-700 text-white font-semibold px-6 py-2 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
          >
            {darkMode ? "🌞 Light" : "🌙 Dark"}
          </button>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 mb-6">
          <h2 className="text-2xl font-bold text-center mb-4">📊 Scoreboard</h2>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="p-4 bg-blue-100 dark:bg-blue-900 rounded-xl">
              <div className="font-bold text-blue-600 dark:text-blue-400 text-lg">X</div>
              <div className="text-3xl font-bold">{score.X}</div>
            </div>
            <div className="p-4 bg-yellow-100 dark:bg-yellow-900 rounded-xl">
              <div className="font-bold text-yellow-600 dark:text-yellow-400 text-lg">Draws</div>
              <div className="text-3xl font-bold">{score.Draws}</div>
            </div>
            <div className="p-4 bg-red-100 dark:bg-red-900 rounded-xl">
              <div className="font-bold text-red-600 dark:text-red-400 text-lg">O</div>
              <div className="text-3xl font-bold">{score.O}</div>
            </div>
          </div>
        </div>

        {historyLog.length > 0 && (
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
            <h2 className="text-2xl font-bold text-center mb-4">📜 Game History</h2>
            <div className="max-h-40 overflow-y-auto">
              <ul className="space-y-2">
                {historyLog.slice(-10).reverse().map((log, index) => (
                  <li key={index} className="text-center p-2 bg-gray-50 dark:bg-gray-700 rounded-lg text-sm">
                    {log}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;