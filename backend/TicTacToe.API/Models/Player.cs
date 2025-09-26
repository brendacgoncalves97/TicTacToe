using System;
using System.Collections.Generic;

namespace TicTacToe.API.Models
{
    public class Player
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public DateTime CreatedAt { get; set; } = DateTime.Now;
        public ICollection<Game> GamesAsX { get; set; } = new List<Game>();
        public ICollection<Game> GamesAsO { get; set; } = new List<Game>();
        public ICollection<Game> Wins { get; set; } = new List<Game>();
    }
}