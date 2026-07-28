# Tushar Hedau — Java Backend Developer Portfolio

A full-stack, production-grade portfolio application showcasing backend engineering expertise through real-time GitHub integration, persistent contact management, and a performant React frontend.

## Features

- **Responsive Portfolio Sections**: Hero, About, Experience, Skills, Projects, Education, Certifications, Resume, GitHub, Contact, Footer
- **GitHub Integration**: Live profile and repository data from GitHub API with graceful fallback handling
- **Contact API**: Persistent contact messages via Spring Boot + MySQL with optional SMTP email notifications
- **Production Optimization**: Lazy-loaded sections, error boundaries, optimized bundles, Docker multi-stage builds
- **CI/CD**: GitHub Actions pipeline for lint, test, build, and Docker image creation
- **Security**: Security headers, restricted CORS, environment-based configuration, no exposed secrets
- **Accessibility**: WCAG 2.2 AA compliant with keyboard navigation, skip links, focus management, reduced motion support
- **SEO**: Meta tags, Open Graph, Twitter Cards, JSON-LD structured data, robots.txt, sitemap.xml

## Tech Stack

### Frontend
- React 19 + TypeScript
- Vite 8
- Tailwind CSS 4
- Framer Motion 12
- Axios
- Oxlint

### Backend
- Java 21 + Spring Boot 3.3
- Spring Data JPA
- Spring Mail
- SpringDoc OpenAPI
- MySQL 8.0 / H2 (dev)
- Maven

### DevOps
- Docker + Docker Compose
- GitHub Actions
- Nginx

## Project Structure

```
portfolio/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── sections/
│   │   ├── services/
│   │   ├── hooks/
│   │   ├── data/
│   │   └── styles/
│   ├── public/
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/tushar/portfolio/
│   │   │   └── resources/
│   │   └── test/
│   ├── Dockerfile
│   └── pom.xml
├── docker-compose.yml
├── .github/workflows/ci.yml
└── docs/
    ├── architecture.md
    ├── api.md
    ├── setup.md
    ├── deployment.md
    └── screenshots/
```

## Quick Start

### Prerequisites
- Node.js 20+
- Java 21+
- Maven 3.8+
- Docker & Docker Compose (optional)

### Local Development

1. Clone the repository:
```bash
git clone https://github.com/TusharHedau/portfolio.git
cd portfolio
```

2. Frontend:
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

3. Backend:
```bash
cd backend
cp .env.example .env
mvn spring-boot:run
```

### Docker

```bash
docker compose up --build
```

Frontend available at `http://localhost:3000`
Backend available at `http://localhost:8080`

## Environment Variables

### Frontend (`.env`)
```
VITE_API_BASE_URL=http://localhost:8080/api
VITE_SITE_URL=http://localhost:5173
```

### Backend (`.env`)
```
SERVER_PORT=8080
DB_URL=jdbc:mysql://localhost:3306/portfolio_db
DB_USERNAME=root
DB_PASSWORD=
FRONTEND_URL=http://localhost:5173
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=
MAIL_PASSWORD=
GITHUB_TOKEN=
GITHUB_USERNAME=TusharHedau
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/github/profile` | GitHub profile data |
| GET | `/api/github/repos` | Public repositories |
| POST | `/api/contact` | Submit contact message |

Swagger UI available at `/swagger-ui/index.html` in development.

## Deployment

### Frontend (Vercel)
1. Import `frontend/` as a Vercel project
2. Set environment variables in Vercel dashboard
3. Deploy

### Backend (Render)
1. Create new Web Service from `backend/`
2. Set environment variables in Render dashboard
3. Connect production MySQL database
4. Deploy

See [docs/deployment.md](docs/deployment.md) for detailed instructions.

## Architecture

```
React Frontend (Vite)
    │
    ├── Axios ──► Spring Boot Backend
    │                   │
    │                   ├── MySQL ──► Contact Messages
    │                   │
    │                   ├── SMTP ──► Email Notifications
    │                   │
    │                   └── GitHub API ──► Profile & Repos
    │
    └── Direct ──► GitHub API (fallback)
```

See [docs/architecture.md](docs/architecture.md) for full details.

## License

MIT License — see [LICENSE](LICENSE) for details.

## Author

**Tushar Hedau**
- GitHub: [@TusharHedau](https://github.com/TusharHedau)
- LinkedIn: [tusharhedau](https://linkedin.com/in/tusharhedau)
