using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TicTacToe.API.Data;
using TicTacToe.API.Models;

namespace TicTacToe.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class GamesController : ControllerBase
    {
        private readonly AppDbContext _context;

        public GamesController(AppDbContext context)
        {
            _context = context;
        }

        [HttpPost]
        public async Task<ActionResult<Game>> CreateGame([FromBody] CreateGameRequest request)
        {
            var playerX = new Player { Name = request.PlayerXName };
            var playerO = new Player { Name = request.PlayerOName };

            _context.Players.AddRange(playerX, playerO);
            await _context.SaveChangesAsync();

            var game = new Game
            {
                PlayerXId = playerX.Id,
                PlayerOId = playerO.Id,
                StartTime = DateTime.Now
            };

            _context.Games.Add(game);
            await _context.SaveChangesAsync();

            return Ok(new { 
                Id = game.Id,
                PlayerX = new { Id = playerX.Id, Name = playerX.Name },
                PlayerO = new { Id = playerO.Id, Name = playerO.Name }
            });
        }

        [HttpPost("{id}/move")]
        public async Task<ActionResult> MakeMove(int id, [FromBody] MakeMoveRequest request)
        {
            var game = await _context.Games
                .Include(g => g.Moves)
                .Include(g => g.PlayerX)
                .Include(g => g.PlayerO)
                .FirstOrDefaultAsync(g => g.Id == id);

            if (game == null) return NotFound();

            // Verificar se a posição é válida
            if (request.Position < 0 || request.Position > 8)
                return BadRequest("Posição inválida");

            // Verificar se a posição já está ocupada
            if (game.Moves.Any(m => m.Position == request.Position))
                return BadRequest("Posição já ocupada");

            // Determinar o jogador atual
            var isPlayerX = request.PlayerId == game.PlayerXId;
            var isPlayerO = request.PlayerId == game.PlayerOId;
            
            if (!isPlayerX && !isPlayerO)
                return BadRequest("Jogador não participa deste jogo");

            // Verificar vez do jogador
            var lastMove = game.Moves.OrderByDescending(m => m.MoveNumber).FirstOrDefault();
            if (lastMove != null && lastMove.PlayerId == request.PlayerId)
                return BadRequest("Não é a vez deste jogador");

            var move = new GameMove
            {
                GameId = game.Id,
                PlayerId = request.PlayerId,
                Position = request.Position,
                MoveNumber = game.Moves.Count + 1
            };

            _context.GameMoves.Add(move);

            // Verificar se há vencedor
            var result = CheckGameResult(game);
            if (result.IsGameOver)
            {
                game.EndTime = DateTime.Now;
                if (result.WinnerId.HasValue)
                {
                    game.WinnerId = result.WinnerId.Value;
                }
                else
                {
                    game.IsDraw = true;
                }
            }

            await _context.SaveChangesAsync();

            return Ok(new
            {
                winner = game.WinnerId.HasValue ? (game.WinnerId == game.PlayerXId ? "X" : "O") : null,
                isDraw = game.IsDraw,
                isGameOver = result.IsGameOver,
                nextPlayer = result.IsGameOver ? (int?)null : (lastMove?.PlayerId == game.PlayerXId ? (int?)game.PlayerOId : (int?)game.PlayerXId)
            });
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Game>>> GetGames()
        {
            return await _context.Games
                .Include(g => g.PlayerX)
                .Include(g => g.PlayerO)
                .Include(g => g.Winner)
                .Include(g => g.Moves)
                .OrderByDescending(g => g.StartTime)
                .ToListAsync();
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<Game>> GetGame(int id)
        {
            var game = await _context.Games
                .Include(g => g.PlayerX)
                .Include(g => g.PlayerO)
                .Include(g => g.Winner)
                .Include(g => g.Moves)
                .FirstOrDefaultAsync(g => g.Id == id);

            if (game == null) return NotFound();

            return game;
        }

        private GameResult CheckGameResult(Game game)
        {
            var moves = game.Moves.OrderBy(m => m.MoveNumber).ToList();
            var board = new int?[9];

            foreach (var move in moves)
            {
                board[move.Position] = move.PlayerId == game.PlayerXId ? 1 : 2;
            }

            // Verificar linhas
            for (int i = 0; i < 3; i++)
            {
                if (board[i * 3] != null && board[i * 3] == board[i * 3 + 1] && board[i * 3] == board[i * 3 + 2])
                {
                    return new GameResult { IsGameOver = true, WinnerId = board[i * 3] == 1 ? game.PlayerXId : game.PlayerOId };
                }
            }

            // Verificar colunas
            for (int i = 0; i < 3; i++)
            {
                if (board[i] != null && board[i] == board[i + 3] && board[i] == board[i + 6])
                {
                    return new GameResult { IsGameOver = true, WinnerId = board[i] == 1 ? game.PlayerXId : game.PlayerOId };
                }
            }

            // Verificar diagonais
            if (board[0] != null && board[0] == board[4] && board[0] == board[8])
            {
                return new GameResult { IsGameOver = true, WinnerId = board[0] == 1 ? game.PlayerXId : game.PlayerOId };
            }
            if (board[2] != null && board[2] == board[4] && board[2] == board[6])
            {
                return new GameResult { IsGameOver = true, WinnerId = board[2] == 1 ? game.PlayerXId : game.PlayerOId };
            }

            // Verificar empate
            if (moves.Count == 9)
            {
                return new GameResult { IsGameOver = true, IsDraw = true };
            }

            return new GameResult { IsGameOver = false };
        }
    }

    public class CreateGameRequest
    {
        public string PlayerXName { get; set; } = string.Empty;
        public string PlayerOName { get; set; } = string.Empty;
    }

    public class MakeMoveRequest
    {
        public int PlayerId { get; set; }
        public int Position { get; set; }
    }

    public class GameResult
    {
        public bool IsGameOver { get; set; }
        public int? WinnerId { get; set; }
        public bool IsDraw { get; set; }
    }
}