# API Documentation

## Base URL

```
http://localhost:8080/api
```

Production: `https://your-backend.onrender.com/api`

## Health

### GET /health

Returns service health status.

**Response**
```json
{
  "status": "UP",
  "service": "portfolio-backend"
}
```

## GitHub

### GET /github/profile

Returns GitHub profile information.

**Response**
```json
{
  "login": "TusharHedau",
  "name": "Tushar Hedau",
  "bio": "Java Backend Developer",
  "avatarUrl": "https://avatars.githubusercontent.com/u/...",
  "publicRepos": 42,
  "followers": 120,
  "following": 50,
  "location": "India",
  "blog": "https://tusharhedau.com",
  "createdAt": "2020-01-01T00:00:00Z"
}
```

### GET /github/repos

Returns public repositories sorted by updated date.

**Response**
```json
[
  {
    "id": 123456,
    "name": "spring-boot-microservice",
    "fullName": "TusharHedau/spring-boot-microservice",
    "description": "Microservice architecture with Spring Boot",
    "language": "Java",
    "stars": 15,
    "forks": 3,
    "updatedAt": "2026-07-01T00:00:00Z",
    "htmlUrl": "https://github.com/TusharHedau/spring-boot-microservice"
  }
]
```

## Contact

### POST /contact

Submit a contact message.

**Request Body**
```json
{
  "name": "Tushar",
  "email": "tushar@example.com",
  "subject": "Portfolio Inquiry",
  "message": "Hello, I would like to discuss a project."
}
```

**Validation Rules**
- `name`: required, 2-100 characters
- `email`: required, valid email format
- `subject`: required, 2-255 characters
- `message`: required, 10-5000 characters

**Success Response**
```json
{
  "success": true,
  "message": "Message sent successfully"
}
```

**Error Response**
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": {
    "email": "Invalid email format",
    "message": "Message must be at least 10 characters"
  }
}
```

## Error Codes

| HTTP Status | Meaning |
|-------------|---------|
| 200 | Success |
| 400 | Validation error |
| 404 | Not found |
| 429 | GitHub API rate limited |
| 500 | Server error |

## Swagger

Interactive API documentation available at:
```
/swagger-ui/index.html
```
