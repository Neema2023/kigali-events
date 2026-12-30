# KigaliEvents – Docker Compose Challenge

## 1. Project Overview

KigaliEvents is a web application designed to help people discover and create events happening in Kigali, Rwanda.

Users can explore upcoming events, search for events, filter events by category, view event information, and create new events.

This project was developed as part of Week 13 Workshop 2: Docker Compose Challenge.

The main goal was to containerize the application and run multiple services together using Docker Compose.

## 2. Technologies Used

- Next.js 16.5.3
- React
- TypeScript
- Tailwind CSS
- PostgreSQL 16
- Node.js 22 Alpine
- JSON Server 0.17.4
- Docker
- Docker Compose

## 3. Application Features

- Display upcoming events.
- Search events by title, location, and category.
- Filter events by category.
- Create new events.
- Add event descriptions, dates, times, locations, prices, and image URLs.
- Store event information in PostgreSQL.
- Use JSON Server for mock event data.

## 4. Docker Architecture

The application runs using three Docker services:

1. **Web:** Runs the Next.js application.
2. **API:** Runs JSON Server and provides mock event data.
3. **Database:** Runs PostgreSQL and stores event information.

### Architecture Diagram

```text
                  USER / BROWSER
                        |
                        |
                 http://localhost:3001
                        |
                 +----------------+
                 |   WEB SERVICE  |
                 |     Next.js    |
                 |   Port: 3000   |
                 +----------------+
                     /        \
                    /          \
                   /            \
          API_URL /              \ DATABASE_URL
                 /                \
        +---------------+    +----------------+
        |  API SERVICE  |    |    DATABASE    |
        |  JSON Server  |    |   PostgreSQL   |
        |  Port: 4000   |    |   Port: 5432   |
        +---------------+    +----------------+

              Docker Compose Network
                kigali-events_default
```

### Port Configuration

| Service | Container Port | Host Port |
|---|---:|---:|
| Web | 3000 | 3001 |
| API | 4000 | 4000 |
| PostgreSQL | 5432 | 5432 |

All services communicate through the default Docker Compose network.

## 5. Project Structure

```text
kigali-events/
│
├── db/
│   └── init.sql
│
├── mock/
│   └── db.json
│
├── public/
│
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── db/
│   │   │   └── events/
│   │   ├── events/
│   │   │   └── new/
│   │   └── page.tsx
│   │
│   └── lib/
│       ├── db.ts
│       └── events.ts
│
├── .dockerignore
├── .env.example
├── Dockerfile
├── docker-compose.yml
├── next.config.ts
├── package.json
└── README.md
```

## 6. How to Run the Project

### Prerequisites

- Docker Desktop
- Git
- Node.js (optional for running outside Docker)

### Step 1: Clone the repository

```bash
git clone <your-repository-url>
cd kigali-events
```

### Step 2: Create the environment file

Copy `.env.example` to `.env`.

On Windows:

```powershell
copy .env.example .env
```

Configure the required database variables in `.env`:

```env
POSTGRES_USER=events
POSTGRES_PASSWORD=your_secure_password
POSTGRES_DB=events
```

### Step 3: Build and start the services

```bash
docker compose up --build
```

To run in the background:

```bash
docker compose up --build -d
```

### Step 4: Check running containers

```bash
docker compose ps
```

### Step 5: Access the application

- Web application: http://localhost:3001
- Events API: http://localhost:4000/events

### Step 6: View logs

```bash
docker compose logs web
docker compose logs api
docker compose logs db
```

### Step 7: Stop the application

```bash
docker compose down
```

To remove containers and the database volume:

```bash
docker compose down -v
```

**Note:** Removing the volume deletes the persistent PostgreSQL data.

## 7. Docker Compose Services

### Web Service

- Uses the project's Dockerfile.
- Builds and runs the Next.js production application.
- Uses port 3000 inside the container.
- Exposes port 3001 on the host.
- Connects to the API and PostgreSQL services.

### API Service

- Uses Node.js 22 Alpine.
- Runs JSON Server 0.17.4.
- Reads mock event data from `mock/db.json`.
- Uses port 4000.
- Mounts the mock directory into the container.

### Database Service

- Uses PostgreSQL 16 Alpine.
- Stores event information.
- Uses the `pgdata` persistent volume.
- Loads the database initialization script from `db/init.sql`.
- Uses a health check with `pg_isready`.

## 8. Step 4 – Docker Compose Checklist

- [x] Created the Docker Compose configuration.
- [x] Configured the Next.js web service.
- [x] Configured the JSON Server API service.
- [x] Configured the PostgreSQL database service.
- [x] Configured service communication through Docker networking.
- [x] Configured environment variables.
- [x] Added PostgreSQL persistent storage.
- [x] Added a PostgreSQL health check.
- [x] Created the Next.js Dockerfile.
- [x] Successfully built the Docker image.
- [x] Successfully started the three services.
- [x] Verified running containers using `docker compose ps`.
- [x] Verified API communication from the web container.
- [x] Accessed the application through port 3001.

## 9. Step 6 – Debugging the Planted Bug

During the Docker Compose challenge, I encountered and investigated several configuration and runtime issues.

### Issue 1: Missing Dockerfile

Docker initially failed because the Dockerfile was missing from the project directory.

**Solution:** Created the Dockerfile and successfully built the web image using:

```bash
docker compose build web
```

### Issue 2: Port conflict

Port 3000 was already being used by another process on my computer.

**Solution:** Changed the web service host port from 3000 to 3001 while keeping the internal container port at 3000.

### Issue 3: Database connection

When running Next.js directly on Windows, the application attempted to connect to PostgreSQL using localhost, resulting in an ECONNREFUSED error.

**Solution:** Used the correct database hostname inside Docker Compose:

```text
db:5432
```

The database connection works through the Docker network.

### Issue 4: Event data mismatch

The application encountered problems because the event fields returned by the API did not always match the fields expected by the frontend.

**Solution:** Investigated the API response and adjusted the event data handling to use the correct field names.

## 10. What I Learned

Through this project, I learned:

- How to containerize a Next.js application.
- How to write and configure a Dockerfile.
- How to manage multiple services using Docker Compose.
- How containers communicate through Docker networks.
- How to configure environment variables.
- How to use PostgreSQL with Docker.
- How to persist database information using Docker volumes.
- How to configure database health checks.
- How to identify and fix Docker configuration problems.
- How to troubleshoot port conflicts and database connection errors.

## 11. Conclusion

Building KigaliEvents helped me understand how to run a full-stack application using Docker Compose.

I successfully configured the web application, API service, and PostgreSQL database to run as separate containers.

This project improved my understanding of containerization, database management, networking, and application deployment.

