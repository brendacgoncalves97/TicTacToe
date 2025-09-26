import React, { useState, useEffect } from 'react';
import axios from 'axios';
import GameBoard from './components/GameBoard';
import PlayerForm from './components/PlayerForm';
import History from './components/History';
import Statistics from './components/Statistics';
import './App.css';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

function App() {
  const [currentView, setCurrentView] = useState('setup');
  const [players, setPlayers] = useState({ x: '', o: '' });
  const [currentGame, setCurrentGame] = useState(null);
  const [gamesHistory, setGamesHistory] = useState([]);

  useEffect(() => {
    fetchGamesHistory();
  }, []);

  const fetchGamesHistory = async () => {
    try {
      const response = await axios.get(`${API_BASE}/games`);
      setGamesHistory(response.data);
    } catch (error) {
      console.error('Erro ao carregar histórico:', error);
    }
  };

  const startGame = async (playerX, playerO) => {
    try {
      const response = await axios.post(`${API_BASE}/games`, {
        playerXName: playerX,
        playerOName: playerO
      });
      
      setCurrentGame(response.data);
      setPlayers({ 
        x: playerX, 
        o: playerO,
        xId: response.data.PlayerX.Id,
        oId: response.data.PlayerO.Id
      });
      setCurrentView('game');
    } catch (error) {
      console.error('Erro ao iniciar jogo:', error);
      alert('Erro ao iniciar jogo. Verifique se o servidor está rodando.');
    }
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>🎯 Jogo da Velha 🎯</h1>
        <nav className="nav-menu">
          <button 
            className={currentView === 'setup' ? 'active' : ''}
            onClick={() => setCurrentView('setup')}
          >
            Novo Jogo
          </button>
          <button 
            className={currentView === 'history' ? 'active' : ''}
            onClick={() => setCurrentView('history')}
          >
            Histórico
          </button>
          <button 
            className={currentView === 'statistics' ? 'active' : ''}
            onClick={() => setCurrentView('statistics')}
          >
            Estatísticas
          </button>
        </nav>
      </header>

      <main className="main-content">
        {currentView === 'setup' && (
          <PlayerForm onStartGame={startGame} />
        )}

        {currentView === 'game' && currentGame && (
          <GameBoard 
            game={currentGame}
            players={players}
            onGameEnd={fetchGamesHistory}
            onReturn={() => setCurrentView('setup')}
          />
        )}

        {currentView === 'history' && (
          <History games={gamesHistory} />
        )}

        {currentView === 'statistics' && (
          <Statistics games={gamesHistory} />
        )}
      </main>
    </div>
  );
}

export default App;