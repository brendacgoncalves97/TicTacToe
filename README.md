# 🎯 Jogo da Velha - Aplicação Completa

[![.NET](https://img.shields.io/badge/.NET-6.0-purple)](https://dotnet.microsoft.com/)
[![React](https://img.shields.io/badge/React-18-blue)](https://reactjs.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-13-blue)](https://www.postgresql.org/)
[![Docker](https://img.shields.io/badge/Docker-Compose-blue)](https://docker.com/)

Uma aplicação completa de Jogo da Velha com frontend em React, backend em .NET e banco PostgreSQL.

## ✨ Funcionalidades

- ✅ **Jogo para 2 jogadores** com alternância de turnos
- ✅ **Persistência** em banco PostgreSQL
- ✅ **Histórico completo** de partidas
- ✅ **Estatísticas** com gráficos interativos
- ✅ **Interface moderna** e responsiva
- ✅ **Nomes personalizados** dos jogadores
- ✅ **Docker Compose** para fácil execução

## 🚀 Como Executar

### Pré-requisitos
- Docker e Docker Compose
- Ou .NET 6 SDK e Node.js 16+ (para execução sem Docker)

### Método 1: Docker (Recomendado)
```bash
# Clone o repositório
git clone https://github.com/brendacgoncalves97/tic-tac-toe
cd tic-tac-toe

# Execute o script de inicialização (Windows)
start-dev.bat

# Ou execute manualmente
docker-compose up -d