import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE = 'http://localhost:5000/api';

function GameBoard({ game, players, onGameEnd }) {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState('X');
  const [winner, setWinner] = useState(null);
  const [isDraw, setIsDraw] = useState(false);

  useEffect(() => {
    loadGameState();
  }, [game]);

  const loadGameState = async () => {
    try {
      const response = await axios.get(`${API_BASE}/games/${game.id}`);
      const gameData = response.data;
      
      // Reconstruir tabuleiro a partir dos movimentos
      const newBoard = Array(9).fill(null);
      gameData.moves.forEach(move => {
        const symbol = move.playerId === game.playerXId ? 'X' : 'O';
        newBoard[move.position] = symbol;
      });
      
      setBoard(newBoard);
      setCurrentPlayer(gameData.currentPlayer);
      setWinner(gameData.winner);
      setIsDraw(gameData.isDraw);
    } catch (error) {
      console.error('Erro ao carregar estado do jogo:', error);
    }
  };

  const handleCellClick = async (position) => {
    if (board[position] || winner || isDraw) return;

    try {
      const playerId = currentPlayer === 'X' ? game.playerXId : game.playerOId;
      const response = await axios.post(`${API_BASE}/games/${game.id}/move`, {
        playerId,
        position
      });

      const result = response.data;
      const newBoard = [...board];
      newBoard[position] = currentPlayer;
      
      setBoard(newBoard);
      setCurrentPlayer(result.currentPlayer);
      
      if (result.winner) {
        setWinner(result.winner);
        onGameEnd();
      } else if (result.isDraw) {
        setIsDraw(true);
        onGameEnd();
      }
    } catch (error) {
      console.error('Erro ao fazer movimento:', error);
    }
  };

  const renderCell = (index) => (
    <button
      key={index}
      className={`cell ${board[index] ? `cell-${board[index].toLowerCase()}` : ''}`}
      onClick={() => handleCellClick(index)}
      disabled={!!board[index] || winner || isDraw}
    >
      {board[index]}
    </button>
  );

  return (
    <div className="game-board">
      <div className="players-info">
        <div className={`player-x ${currentPlayer === 'X' ? 'active' : ''}`}>
          ✖️ {players.x}
        </div>
        <div className={`player-o ${currentPlayer === 'O' ? 'active' : ''}`}>
          ⭕ {players.o}
        </div>
      </div>

      <div className="board">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map(renderCell)}
      </div>

      <div className="game-status">
        {winner && (
          <div className="winner-message">
            🎉 {winner === 'X' ? players.x : players.o} venceu!
          </div>
        )}
        {isDraw && <div className="draw-message">🤝 Empate!</div>}
      </div>
    </div>
  );
}

export default GameBoard;