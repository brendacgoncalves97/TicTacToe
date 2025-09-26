import React from 'react';
import './History.css';

function History({ games }) {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('pt-BR');
  };

  const getGameResult = (game) => {
    if (game.isDraw) return 'Empate';
    if (game.winner) return `Vencedor: ${game.winner.name}`;
    return 'Em andamento';
  };

  return (
    <div className="history-container">
      <h2>📊 Histórico de Partidas</h2>
      
      {games.length === 0 ? (
        <div className="no-games">Nenhuma partida encontrada</div>
      ) : (
        <div className="games-list">
          {games.map((game) => (
            <div key={game.id} className="game-card">
              <div className="game-players">
                <span className="player-x">✖️ {game.playerX.name}</span>
                <span className="vs">vs</span>
                <span className="player-o">⭕ {game.playerO.name}</span>
              </div>
              
              <div className="game-info">
                <div className="game-result">
                  {getGameResult(game)}
                </div>
                <div className="game-date">
                  {formatDate(game.startTime)}
                </div>
                <div className="game-moves">
                  Movimentos: {game.moves?.length || 0}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default History;