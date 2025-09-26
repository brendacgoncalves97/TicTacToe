using System;
using System.Collections.Generic;

namespace TicTacToe.API.Models
{
    public class Game
    {
        public int Id { get; set; }
        public int PlayerXId { get; set; }
        public Player PlayerX { get; set; } = null!;
        public int PlayerOId { get; set; }
        public Player PlayerO { get; set; } = null!;
        public int? WinnerId { get; set; }
        public Player Winner { get; set; }
        public DateTime StartTime { get; set; } = DateTime.Now;
        public DateTime? EndTime { get; set; }
        public bool IsDraw { get; set; } = false;
        public ICollection<GameMove> Moves { get; set; } = new List<GameMove>();
    }
}