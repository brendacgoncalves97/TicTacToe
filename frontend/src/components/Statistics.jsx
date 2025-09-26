import React from 'react';
import { Bar, Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import './Statistics.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

function Statistics({ games }) {
  const calculateStats = () => {
    const playerStats = {};
    let totalGames = games.length;
    let draws = 0;
    let playerXWins = 0;
    let playerOWins = 0;

    games.forEach(game => {
      if (game.isDraw) {
        draws++;
      } else if (game.winner) {
        const winnerName = game.winner.name;
        playerStats[winnerName] = (playerStats[winnerName] || 0) + 1;
        
        if (game.winner.id === game.playerX.id) {
          playerXWins++;
        } else {
          playerOWins++;
        }
      }
    });

    return { playerStats, totalGames, draws, playerXWins, playerOWins };
  };

  const { playerStats, totalGames, draws, playerXWins, playerOWins } = calculateStats();

  const barData = {
    labels: Object.keys(playerStats),
    datasets: [
      {
        label: 'Vitórias',
        data: Object.values(playerStats),
        backgroundColor: 'rgba(75, 192, 192, 0.6)',
        borderColor: 'rgba(75, 192, 192, 1)',
        borderWidth: 1,
      },
    ],
  };

  const pieData = {
    labels: ['Empates', 'Vitórias X', 'Vitórias O'],
    datasets: [
      {
        data: [draws, playerXWins, playerOWins],
        backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56'],
        borderColor: ['#FF6384', '#36A2EB', '#FFCE56'],
        borderWidth: 1,
      },
    ],
  };

  const barOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Vitórias por Jogador'
      }
    }
  };

  const pieOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Distribuição de Resultados'
      }
    }
  };

  return (
    <div className="statistics-container">
      <h2>📈 Estatísticas do Jogo</h2>
      
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total de Partidas</h3>
          <div className="stat-number">{totalGames}</div>
        </div>
        
        <div className="stat-card">
          <h3>Empates</h3>
          <div className="stat-number">{draws}</div>
        </div>
        
        <div className="stat-card">
          <h3>Vitórias X</h3>
          <div className="stat-number">{playerXWins}</div>
        </div>
        
        <div className="stat-card">
          <h3>Vitórias O</h3>
          <div className="stat-number">{playerOWins}</div>
        </div>
      </div>

      <div className="charts-container">
        <div className="chart-wrapper">
          <Bar data={barData} options={barOptions} />
        </div>
        
        <div className="chart-wrapper">
          <Pie data={pieData} options={pieOptions} />
        </div>
      </div>
    </div>
  );
}

export default Statistics;