-- Esquema do banco de dados para o jogo da velha

-- Tabela para armazenar informações dos jogadores
CREATE TABLE Players (
    Id SERIAL PRIMARY KEY,
    Name VARCHAR(100) NOT NULL,
    CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela para armazenar informações dos jogos
CREATE TABLE Games (
    Id SERIAL PRIMARY KEY,
    PlayerXId INT NOT NULL REFERENCES Players(Id),
    PlayerOId INT NOT NULL REFERENCES Players(Id),
    WinnerId INT REFERENCES Players(Id),
    StartTime TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    EndTime TIMESTAMP,
    IsDraw BOOLEAN DEFAULT FALSE
);

-- Tabela para armazenar os movimentos dos jogos
CREATE TABLE GameMoves (
    Id SERIAL PRIMARY KEY,
    GameId INT NOT NULL REFERENCES Games(Id),
    PlayerId INT NOT NULL REFERENCES Players(Id),
    Position INT NOT NULL CHECK (Position BETWEEN 0 AND 8),
    MoveNumber INT NOT NULL,
    Timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Índices para otimizar consultas
CREATE INDEX IX_GameMoves_GameId ON GameMoves(GameId);
CREATE INDEX IX_Games_StartTime ON Games(StartTime DESC);