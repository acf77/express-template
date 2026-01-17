# API Template

Simple Express.js API template for testing Trapiche deployments.

## Endpoints

### GET /
Returns a simple hello world message.

**Response:**
```json
{
  "message": "Hello World!"
}
```

### GET /api/hello
Returns hello world from the API route.

**Response:**
```json
{
  "message": "Hello World from API!"
}
```

### POST /api/name
Returns your name from the request body.

**Request:**
```json
{
  "name": "Your Name"
}
```

**Response:**
```json
{
  "message": "Hello, Your Name!",
  "name": "Your Name"
}
```

### GET /health
Health check endpoint.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2026-01-17T19:30:00.000Z"
}
```

## Local Development

```bash
# Install dependencies
npm install

# Start server
npm start
```

Server runs on port 3000 by default (or PORT environment variable).

## Testing

```bash
# Test GET route
curl http://localhost:3000/

# Test POST route
curl -X POST http://localhost:3000/api/name \
  -H "Content-Type: application/json" \
  -d '{"name": "Alice"}'

# Health check
curl http://localhost:3000/health
```

## Deploy to Trapiche

1. Push this repo to GitHub
2. Deploy via Trapiche API:
```bash
POST /api/deployments
{
  "repoURL": "https://github.com/username/api-template",
  "appName": "my-api",
  "branch": "main"
}
```

3. Access at: `https://my-api-{random}.ssr.trapiche.cloud`
