# Setup Guide

## Prerequisites

- Node.js 20+ and npm
- Java 21+ (Eclipse Temurin recommended)
- Maven 3.8+
- MySQL 8.0 (optional for local dev; H2 used by default)

## Frontend Setup

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

The frontend runs at `http://localhost:5173`.

## Backend Setup

```bash
cd backend
cp .env.example .env
mvn clean install
mvn spring-boot:run
```

The backend runs at `http://localhost:8080`.

## Environment Configuration

### Frontend Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_BASE_URL` | Backend API URL | `http://localhost:8080/api` |
| `VITE_SITE_URL` | Production site URL | (empty) |

### Backend Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `SERVER_PORT` | Server port | `8080` |
| `DB_URL` | JDBC connection string | H2 in-memory (dev) |
| `DB_USERNAME` | Database username | `sa` (dev) |
| `DB_PASSWORD` | Database password | (empty) |
| `FRONTEND_URL` | Allowed CORS origin | `http://localhost:5173` |
| `MAIL_HOST` | SMTP host | `smtp.gmail.com` |
| `MAIL_PORT` | SMTP port | `587` |
| `MAIL_USERNAME` | SMTP username | (empty) |
| `MAIL_PASSWORD` | SMTP password | (empty) |
| `GITHUB_TOKEN` | GitHub personal access token | (empty) |
| `GITHUB_USERNAME` | GitHub username | `TusharHedau` |

## Docker Setup

```bash
docker compose up --build
```

Services:
- Frontend: `http://localhost:3000`
- Backend: `http://localhost:8080`
- MySQL: `localhost:3306`

## Profiles

### Dev
- Database: H2 in-memory
- Port: 8080
- Swagger: Enabled
- Logging: DEBUG

### Prod
- Database: MySQL
- Port: Configurable via `SERVER_PORT`
- Swagger: Enabled (disable for production if needed)
- Logging: INFO
- Compression: Enabled
- Graceful shutdown: Enabled

### Test
- Database: H2 in-memory
- Port: Random
- Swagger: Disabled

## Troubleshooting

**Port already in use**
```bash
# Change port in .env
SERVER_PORT=8081
```

**MySQL connection refused**
Ensure MySQL is running and credentials are correct.

**GitHub API rate limit**
Set `GITHUB_TOKEN` in `.env` to increase rate limit.

**CORS errors**
Ensure `FRONTEND_URL` matches the frontend origin exactly.
