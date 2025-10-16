"use client";

import { useState } from "react";
import Square from "@/components/Square";
import { Board, GameState, Player, Game, Move, GameHistory } from "@/types/types";

export default function Home() {
    const [game, setGame] = useState<Game>({
        board: { cells: [[null, null, null], [null, null, null], [null, null, null]] },
        currentPlayer: "X",
        state: "ongoing"
    });

    const [history, setHistory] = useState<GameHistory>({
        moves: [],
        finalState: null
    });

    const handleClick = (row: number, col: number) => {
        if (game.board.cells[row][col] || game.state !== "ongoing") return;

        const newBoard = game.board.cells.map(r => [...r]);
        newBoard[row][col] = game.currentPlayer;

        const newMove = { row, col, player: game.currentPlayer } as Move;

        setGame({
            board: { cells: newBoard },
            currentPlayer: game.currentPlayer === "X" ? "O" : "X",
            state: game.state
        });

        setHistory(prev => ({
            ...prev,
            moves: [...prev.moves, newMove]
        }));

        const newState = checkWinner(newBoard);
        if (newState !== "ongoing") {
            setGame(prev => ({ ...prev, state: newState }));
            setHistory(prev => ({ ...prev, finalState: newState }));
        }
            
    };

    const checkWinner = (board: ('X' | 'O' | null)[][]): GameState => {
        const lines = [
            // Rows
            [board[0][0], board[0][1], board[0][2]],
            [board[1][0], board[1][1], board[1][2]],
            [board[2][0], board[2][1], board[2][2]],
            // Columns
            [board[0][0], board[1][0], board[2][0]],
            [board[0][1], board[1][1], board[2][1]],
            [board[0][2], board[1][2], board[2][2]],
            // Diagonals
            [board[0][0], board[1][1], board[2][2]],
            [board[0][2], board[1][1], board[2][0]]
        ];

        for (const line of lines) {
            if (line.every(cell => cell === 'X')) return 'X_wins';
            if (line.every(cell => cell === 'O')) return 'O_wins';
        }

        if (board.flat().every(cell => cell !== null)) return 'draw';

        return 'ongoing';
    }

    return (
        <div className="flex flex-col justify-center items-center h-screen">
            <h1 className="text-4xl mb-5">Tic-Tac-Toe</h1>

            {[0, 1, 2].map(row => (
                <div key={row} className="flex gap-2 mb-2">
                    {[0, 1, 2].map(col => (
                        <Square
                            key={col}
                            value={game.board.cells[row][col]}
                            onClick={() => handleClick(row, col)}
                            col={col}
                            row={row}
                        />
                    ))}
                </div>
            ))}

            <div className="mt-5">
                {game.state === "ongoing" ? (
                    <p>Current Player: {game.currentPlayer}</p>
                ) : game.state === "draw" ? (
                    <p>It's a draw!</p>
                ) : (
                    <p>Winner: {game.state === "X_wins" ? "X" : "O"}</p>
                )}
            </div>
        </div>
    );
}
