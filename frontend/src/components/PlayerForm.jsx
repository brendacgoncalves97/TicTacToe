import React, { useState } from 'react';
import './PlayerForm.css';

function PlayerForm({ onStartGame }) {
  const [playerX, setPlayerX] = useState('');
  const [playerO, setPlayerO] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (playerX.trim() && playerO.trim()) {
      onStartGame(playerX.trim(), playerO.trim());
    }
  };

  return (
    <div className="player-form-container">
      <form onSubmit={handleSubmit} className="player-form">
        <h2>👥 Nomes dos Jogadores</h2>
        
        <div className="input-group">
          <label htmlFor="playerX">Jogador X (✖️)</label>
          <input
            type="text"
            id="playerX"
            value={playerX}
            onChange={(e) => setPlayerX(e.target.value)}
            placeholder="Digite o nome do Jogador X"
            required
          />
        </div>
        
        <div className="input-group">
          <label htmlFor="playerO">Jogador O (⭕)</label>
          <input
            type="text"
            id="playerO"
            value={playerO}
            onChange={(e) => setPlayerO(e.target.value)}
            placeholder="Digite o nome do Jogador O"
            required
          />
        </div>
        
        <button type="submit" className="start-button">
          🎮 Iniciar Jogo
        </button>
      </form>
    </div>
  );
}

export default PlayerForm;