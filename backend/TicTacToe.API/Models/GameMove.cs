using System;

namespace TicTacToe.API.Models
{
    public class GameMove
    {
        public int Id { get; set; }
        public int GameId { get; set; }
        public Game Game { get; set; } = null!;
        public int PlayerId { get; set; }
        public Player Player { get; set; } = null!;
        public int Position { get; set; } // 0-8
        public int MoveNumber { get; set; }
        public DateTime Timestamp { get; set; } = DateTime.Now;
    }
}