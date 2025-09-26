@echo off
echo 🚀 Iniciando Jogo da Velha...

echo 📊 Iniciando PostgreSQL...
docker-compose up -d postgres

echo ⏳ Aguardando PostgreSQL inicializar...
timeout /t 10 /nobreak

echo ⚙️ Iniciando Backend (.NET)...
start powershell -NoExit -Command "cd backend/TicTacToe.API && dotnet run"

echo 🖥️ Iniciando Frontend (React)...
start powershell -NoExit -Command "cd frontend && npm run dev"

echo ✅ Aplicação iniciada!
echo 🌐 Frontend: http://localhost:3000
echo 🔗 Backend: http://localhost:5000
echo 📊 PostgreSQL: localhost:5432

pause