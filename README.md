# Support Ticket – Customer Support & Helpdesk System

Support Ticket is a full-stack customer support and helpdesk application designed to streamline communication between customers, support agents, and administrators. It provides a centralized platform where users can raise support requests, track ticket progress, and communicate with support agents through ticket-based conversations.

The application follows a microservices architecture, with dedicated services for authentication and ticket management, connected through a centralized API Gateway. The frontend provides role-based dashboards and a responsive interface for managing support operations.

## Key Features

- **Authentication & Authorization:** Secure user authentication using JWT and role-based access control with Spring Security.
- **User Management:** User registration and login with dedicated account management.
- **Agent Management:** Administrators can create and manage support agent accounts.
- **Ticket Management:** Users can create support tickets and track their progress.
- **Ticket Assignment:** Administrators can view all tickets and assign them to available agents.
- **Ticket Conversations:** Users and agents can communicate through message threads within individual tickets.
- **Status Management:** Agents can update ticket statuses to track the progress of support requests.
- **Category & Priority Management:** Organize tickets using categories and priority levels.
- **Role-Based Dashboards:** Separate interfaces and access permissions for users, agents, and administrators.
- **Protected Routes:** Frontend route protection based on authentication and user roles.

## User Roles & Permissions

| Role | Permissions |
|---|---|
| `USER` | Create support tickets, view personal tickets, and send messages within tickets. |
| `AGENT` | View assigned tickets, update ticket statuses, and communicate with users. |
| `ADMIN` | View all tickets, create agent accounts, manage ticket categories, and assign tickets to agents. |

## Tech Stack

### Frontend
- React 18
- TypeScript
- Vite
- React Router
- Zustand
- TanStack React Query
- Ant Design
- Axios

### Backend
- Java 21
- Spring Boot
- Spring Security
- Spring Data JPA
- Spring Cloud Gateway
- Netflix Eureka
- JWT (JJWT)
- Gradle
- MySQL

### DevOps & Infrastructure
- Docker
- Docker Compose

## System Architecture

The application follows a microservices architecture where different business responsibilities are handled by independent Spring Boot services.

```text
                    React Frontend
                     (Vite :5173)
                          |
                    HTTP + JWT
                          |
                          v
                   API Gateway :8080
                          |
              +-----------+-----------+
              |                       |
              v                       v
        Auth Service             Ticket Service
          :8081                      :8082
              |                       |
              v                       v
       MySQL Database           MySQL Database
     (authdb)                  (ticketdb)

              Eureka Server :8761
                 (Discovery)
```

### Microservices

| Service | Port | Responsibility |
|---|---:|---|
| Frontend | `5173` | User interface and role-based dashboards |
| Eureka Server | `8761` | Service registration and discovery |
| API Gateway | `8080` | Centralized API routing and CORS configuration |
| Auth Service | `8081` | User authentication, JWT generation, and user/agent management |
| Ticket Service | `8082` | Ticket creation, category management, assignment, status updates, and messaging |

## Project Structure

```text
Support-Ticket/
│
├── Api-Gateway/
│   └── gateway/
│
├── Auth-Service/
│   └── auth/
│
├── Eureka-Server/
│   └── eureka/
│
├── Ticket-Service/
│   └── ticket/
│
├── supportflow-web/
│
├── docker-compose.yml
└── README.md
```

Each Spring Boot service follows a standard Gradle project structure:

```text
src/
└── main/
    ├── java/
    │   └── com/example/<service>/
    └── resources/

build.gradle
Dockerfile
```

## Prerequisites

Ensure the following software is installed:

- Java 21
- Node.js 18 or later
- npm
- MySQL 8 or later
- Docker Desktop (for containerized deployment)

## Getting Started

### 1. Clone the Repository

```bash
git clone <repository-url>
cd Support-Ticket
```

### 2. Configure MySQL

Create the required databases in your MySQL instance:

```sql
CREATE DATABASE support_ticket_authdb;
CREATE DATABASE support_ticket_ticketdb;
```

The application uses Spring Data JPA with `ddl-auto=update` to manage database schema updates automatically.

**Note:** The Docker configuration uses `host.docker.internal` to connect to MySQL running on the host machine. Ensure MySQL is running and accessible through port `3306`.

### 3. Configure Environment Variables

Create a `.env` file in the project root:

```env
DB_USERNAME=root
DB_PASSWORD=your_mysql_password
JWT_SECRET=your_long_random_jwt_secret
```

The backend services use these environment variables for database connectivity and JWT signing.

For production deployments, use a strong, randomly generated JWT secret and keep credentials out of version control.

### 4. Run Backend Services

Open separate terminals for each Spring Boot service.

**Start Eureka Server:**

```powershell
cd Eureka-Server/eureka
.\gradlew.bat bootRun
```

**Start Auth Service:**

```powershell
cd Auth-Service/auth
.\gradlew.bat bootRun
```

**Start Ticket Service:**

```powershell
cd Ticket-Service/ticket
.\gradlew.bat bootRun
```

**Start API Gateway:**

```powershell
cd Api-Gateway/gateway
.\gradlew.bat bootRun
```

For local execution, configure the required environment variables in each terminal:

```powershell
$env:DB_USERNAME="root"
$env:DB_PASSWORD="your_mysql_password"
$env:JWT_SECRET="your_long_random_jwt_secret"
```

Once the services are running, open the Eureka dashboard to verify service registration:

`http://localhost:8761`

### 5. Run the Frontend

Open another terminal:

```bash
cd supportflow-web
npm install
npm run dev
```

The frontend will be available at:

`http://localhost:5173`

The frontend communicates with the backend through the API Gateway.

## Running with Docker Compose

To run the backend microservices using Docker Compose, first build the executable JAR files for each service.

Run the following commands from the repository root:

```powershell
cd Eureka-Server/eureka
.\gradlew.bat bootJar

cd ..\..\Auth-Service\auth
.\gradlew.bat bootJar

cd ..\..\Ticket-Service\ticket
.\gradlew.bat bootJar

cd ..\..\Api-Gateway\gateway
.\gradlew.bat bootJar

cd ..\..\..
docker compose up --build
```

Make sure the root `.env` file is configured before starting Docker Compose.

### Available Services

| Service | URL |
|---|---|
| Eureka Dashboard | `http://localhost:8761` |
| API Gateway | `http://localhost:8080` |
| Auth Service | `http://localhost:8081` |
| Ticket Service | `http://localhost:8082` |

The frontend runs separately:

```bash
cd supportflow-web
npm install
npm run dev
```

To stop the running containers:

```bash
docker compose down
```

## API Documentation

All frontend API requests are routed through the API Gateway running on port `8080`.

### Authentication & User Management

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/auth/register` | Register a new user |
| `POST` | `/api/auth/login` | Authenticate and receive a JWT |
| `GET` | `/api/auth/getAll` | Retrieve all users and agents |
| `POST` | `/api/auth/admin/registerAgent` | Create an agent account (Admin) |

### Category Management

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/categories` | Retrieve all categories |
| `POST` | `/api/categories/addCategory` | Create a new category |

### Ticket Management

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/tickets/createTicket` | Create a support ticket |
| `GET` | `/api/tickets/myTickets` | Retrieve tickets created by the logged-in user |
| `GET` | `/api/tickets/assignedTickets` | Retrieve tickets assigned to the logged-in agent |
| `GET` | `/api/tickets/getAllTickets` | Retrieve all tickets (Admin) |
| `GET` | `/api/tickets/{id}` | Retrieve ticket details |
| `GET` | `/api/tickets/{id}/messages` | Retrieve ticket messages |
| `POST` | `/api/tickets/{id}/sendMessage` | Send a message within a ticket |
| `PATCH` | `/api/tickets/{id}/status` | Update ticket status |
| `POST` | `/api/tickets/{id}/assign` | Assign a ticket to an agent |

### Authentication Header

Protected API endpoints require a valid JWT in the request header:

```http
Authorization: Bearer <jwt_token>
```

## Frontend Scripts

Run these commands from the `supportflow-web` directory.

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm run build` | Compile TypeScript and create a production build |
| `npm run preview` | Preview the production build locally |

---

**Support Ticket** – A microservices-based customer support platform built with React, Spring Boot, Spring Security, and MySQL.
