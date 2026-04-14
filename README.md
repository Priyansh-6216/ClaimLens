# ClaimLens — SQL-Driven Claims Intelligence Platform

ClaimLens is a full-stack analytics platform built to simulate real-world claims operations in healthcare and insurance environments. The application ingests transactional claims data into PostgreSQL and exposes secure dashboards, reporting APIs, and audit workflows through a React frontend and Spring Boot backend.

## Why I built this
I built ClaimLens to demonstrate production-style full-stack engineering with a strong focus on SQL, relational data modeling, performance optimization, and business reporting. Instead of a basic CRUD application, this project emphasizes realistic operational workflows such as claims processing, denial analysis, SLA tracking, fraud-risk visibility, and audit history. To differentiate this project, I've also incorporated an **"AI Lens Insight" Assistant** and a **Time-Travel Audit Timeline**.

## Tech stack
### Frontend
- React
- TypeScript
- Vite
- Tailwind CSS
- Axios
- Recharts

### Backend
- Java 17
- Spring Boot
- Spring Security
- JWT Authentication
- Spring Data JPA
- Bean Validation
- MapStruct

### Database
- PostgreSQL
- Views
- Materialized Views
- Triggers
- Window Functions
- CTE-based analytics queries

## X-Factor Features
- **AI Lens Insight Assistant**: Generates human-readable, context-aware analysis of high-risk claims directly on the dashboard.
- **Audit Time-Traveler**: A powerful UI widget built on top of robust PostgreSQL `audit_logs` that allows users to visualize a claim's historical changes over time.

## Running locally

### Prerequisites
* Java 17
* Node.js 20+
* Docker
* Docker Compose

### Start the full stack
```bash
docker-compose up --build
```
### Frontend
Runs on: `http://localhost:5173`

### Backend API
Runs on: `http://localhost:8080`

### PostgreSQL
Runs on: `localhost:5432`

## Sample credentials
Admin: `admin@claimlens.com / password123`
Analyst: `analyst@claimlens.com / password123`
