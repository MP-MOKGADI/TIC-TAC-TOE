import React, { useEffect, useState } from 'react';
import { Square } from './Square';

type Player = 'X' | 'O' | null;

const winningCombos = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // cols
  [0, 4, 8], [2, 4, 6],            // diagonals
];

const checkWinner = (squares: Player[]): Player | 'Draw' | null => {
  for (let [a, b, c] of winningCombos) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return squares.every(Boolean) ? 'Draw' : null;
};

export const Board: React.FC = () => {
  const [squares, setSquares] = useState<Player[]>(Array(9).fill(null));
  const [isPlayerTurn, setIsPlayerTurn] = useState<boolean>(true);
  const [status, setStatus] = useState<string>('Your turn');

  useEffect(() => {
    const result = checkWinner(squares);
    if (result) {
      setStatus(result === 'Draw' ? 'It\'s a draw!' : `${result} wins!`);
      return;
    }

    if (!isPlayerTurn) {
      const timer = setTimeout(() => {
        computerMove();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [squares, isPlayerTurn]);

  const handleClick = (i: number) => {
    if (!isPlayerTurn || squares[i] || checkWinner(squares)) return;
    const newSquares = squares.slice();
    newSquares[i] = 'X';
    setSquares(newSquares);
    setIsPlayerTurn(false);
  };

  const computerMove = () => {
    const emptyIndices = squares
      .map((val, idx) => (val === null ? idx : null))
      .filter((val) => val !== null) as number[];
    if (emptyIndices.length === 0) return;

    const move = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
    const newSquares = squares.slice();
    newSquares[move] = 'O';
    setSquares(newSquares);
    setIsPlayerTurn(true);
  };

  const resetGame = () => {
    setSquares(Array(9).fill(null));
    setIsPlayerTurn(true);
    setStatus('Your turn');
  };

  return (
    <div>
      <h2>{status}</h2>
      <div className="board">
        {squares.map((value, i) => (
          <Square key={i} value={value || ''} onClick={() => handleClick(i)} />
        ))}
      </div>
      <button onClick={resetGame}>Restart</button>
    </div>
  );
};


