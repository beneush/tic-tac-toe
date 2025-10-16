export type Board = {
    cells: ('X' | 'O' | null)[][];
}

export type GameState = 'ongoing' | 'draw' | 'X_wins' | 'O_wins';

export type Player = 'X' | 'O';

export interface Game {
    board: Board;
    currentPlayer: Player;
    state: GameState;
}

export interface Move {
    row: number;
    col: number;
    player: Player;
}

export interface GameHistory {
    moves: Move[];
    finalState: GameState | null;
}
