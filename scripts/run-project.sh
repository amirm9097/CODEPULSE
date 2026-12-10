git clone <your-repo> codepulse && cd codepulse
cp backend/.env.example backend/.env && cp frontend/.env.example frontend/.env
docker compose up --build
# App: http://localhost:3000  ·  API docs: http://localhost:8000/api/docs/
# Demo login: demo / demopass123
