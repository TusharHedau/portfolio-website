# Architecture Documentation

## System Overview

The portfolio is a client-server application with a React frontend and Spring Boot backend, deployed as separate services communicating over HTTPS.

## Frontend Architecture

```
src/
├── components/
│   ├── common/
│   │   ├── Container.tsx      # Layout wrapper
│   │   ├── Section.tsx        # Section wrapper with id/label
│   │   ├── Button.tsx         # Button variants
│   │   └── ErrorBoundary.tsx  # Error boundary
│   ├── layout/
│   │   └── Navbar.tsx         # Fixed navigation
│   └── ui/
│       ├── ProjectCard.tsx    # Project display card
│       ├── ProjectModal.tsx   # Project detail modal
│       ├── GitHubRepoCard.tsx # Repository card
│       ├── FormField.tsx      # Form input wrapper
│       └── ...
├── sections/
│   ├── Hero.tsx               # Landing section
│   ├── About.tsx              # Bio section
│   ├── Experience.tsx         # Work history
│   ├── Skills.tsx             # Technical skills
│   ├── Projects.tsx           # Featured projects
│   ├── Education.tsx          # Academic background
│   ├── Certifications.tsx     # Certifications
│   ├── Resume.tsx             # Resume download
│   ├── GitHub.tsx             # GitHub integration
│   ├── Contact.tsx            # Contact form
│   └── Footer.tsx             # Site footer
├── services/
│   ├── contactService.ts      # Contact API client
│   └── githubService.ts       # GitHub API client
├── hooks/
│   ├── useActiveSection.ts    # Scroll spy
│   └── useReducedMotionPreference.ts
├── data/
│   └── portfolio.ts           # Static portfolio data
├── styles/
│   └── tokens.css             # CSS custom properties
├── App.tsx                    # Root component
└── main.tsx                   # Entry point
```

### Key Design Decisions

- **Code Splitting**: Non-critical sections lazy-loaded via `React.lazy()` + `Suspense`
- **Error Boundary**: Class component catches render errors, shows fallback UI
- **Animation**: Framer Motion with `useReducedMotionPreference` hook
- **State**: Local `useState` for modal/form state; no global state library
- **Routing**: Hash-based anchor navigation; no React Router

## Backend Architecture

```
src/main/java/com/tushar/portfolio/
├── PortfolioBackendApplication.java  # Spring Boot entry
├── config/
│   ├── CorsConfig.java               # CORS configuration
│   ├── GlobalExceptionHandler.java   # Global error handling
│   └── SecurityHeadersConfig.java    # Security headers filter
├── controller/
│   ├── HealthController.java         # GET /api/health
│   ├── GitHubController.java         # GET /api/github/*
│   └── ContactController.java        # POST /api/contact
├── service/
│   ├── ContactService.java           # Interface
│   ├── ContactServiceImpl.java       # Email + persistence
│   ├── GitHubService.java            # Interface
│   └── GitHubServiceImpl.java        # GitHub API client
├── repository/
│   └── ContactMessageRepository.java # JPA repository
├── entity/
│   ├── ContactMessage.java           # JPA entity
│   └── ContactStatus.java            # Enum
├── dto/
│   ├── ContactRequest.java
│   ├── ContactResponse.java
│   ├── GitHubProfileResponse.java
│   └── GitHubRepositoryResponse.java
└── exception/
    └── GitHubApiException.java
```

### Key Design Decisions

- **Layered Architecture**: Controller → Service → Repository
- **Profiles**: `dev` (H2), `prod` (MySQL), `test` (H2)
- **Validation**: Jakarta Validation on request DTOs
- **Error Handling**: `@RestControllerAdvice` with consistent error response format
- **Security**: No Spring Security; security via CORS config + security headers filter

## Data Flow

### Contact Form Submission
```
User fills form
    │
    ▼
Contact.tsx validates input
    │
    ▼
Axios POST /api/contact
    │
    ▼
ContactController.validate()
    │
    ▼
ContactServiceImpl.save()
    │
    ├── ContactMessageRepository.save() ──► MySQL
    │
    └── JavaMailSender.send() ──► SMTP (optional)
    │
    ▼
ContactResponse { success: true }
    │
    ▼
UI shows success state
```

### GitHub Data Fetching
```
GitHub.tsx mounts
    │
    ▼
useEffect() triggers
    │
    ├── GET /api/github/profile
    │       │
    │       ▼
    │   GitHubServiceImpl.fetchProfile()
    │       │
    │       ├── Cache hit? Return cached
    │       │
    │       └── Cache miss? RestTemplate ──► GitHub API
    │               │
    │               ▼
    │           GitHubProfileResponse
    │
    └── GET /api/github/repos
            │
            ▼
        GitHubServiceImpl.fetchRepos()
            │
            ├── Cache hit? Return cached
            │
            └── Cache miss? RestTemplate ──► GitHub API
                    │
                    ▼
                GitHubRepositoryResponse[]
```

## Database Schema

### contact_messages
| Column | Type | Constraints |
|--------|------|-------------|
| id | BIGINT | PRIMARY KEY, AUTO_INCREMENT |
| name | VARCHAR(100) | NOT NULL |
| email | VARCHAR(255) | NOT NULL |
| subject | VARCHAR(255) | NOT NULL |
| message | TEXT | NOT NULL |
| status | VARCHAR(20) | DEFAULT 'NEW' |
| created_at | TIMESTAMP | NOT NULL, DEFAULT CURRENT_TIMESTAMP |
| updated_at | TIMESTAMP | NOT NULL, DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP |

## Caching Strategy

GitHub API responses cached in-memory with TTL:
- Profile: 10 minutes
- Repos: 10 minutes

Cache invalidated on application restart.

## Security

- **CORS**: Restricted to `FRONTEND_URL` environment variable
- **Headers**: `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`
- **Secrets**: All credentials via environment variables; no hardcoded values
- **Logging**: INFO level in production; no PII, tokens, or passwords logged

## Performance

- Frontend lazy loads 7 sections
- Production builds use hidden sourcemaps
- Bundle split into logical chunks
- Reduced motion animations via CSS media query + React hook
