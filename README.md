# TaskFlow — Full Stack Task Management System

A production-style mini project built from the supplied Full Stack Assignment requirements.

## Stack

- Frontend: React 18, Vite, React Router, Axios, Recharts, Lucide React
- Backend: Node.js, Express, JWT, bcrypt, Helmet, CORS
- Database: MongoDB + Mongoose

## Implemented requirements

### Authentication
- User signup and login
- JWT authentication
- Password hashing with bcrypt
- Email/password validation
- Protected API routes

### Task management
- Create, view, update and delete tasks
- Mark tasks complete / active
- Fields: title, description, status, priority, due date

### Filtering & search
- Filter by status
- Filter by priority
- Search by title
- Sort by created date, due date, priority or title
- Ascending / descending order

### Analytics
- Total tasks
- Completed tasks
- Pending tasks
- Completion percentage
- Status distribution chart
- Priority distribution chart
- Upcoming deadlines

### Product enhancements
- Pagination
- Responsive layout
- Dark mode
- Loading states
- Error states
- Global API error handling
- MongoDB indexes for common task queries

## Project structure

```text
task-management-system/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── utils/
│   │   └── server.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── .env.example
│   └── package.json
├── docker-compose.yml
└── README.md
```

## Local setup

### 1. Start MongoDB

With Docker:

```bash
docker compose up -d mongo
```

Or use a local MongoDB installation / MongoDB Atlas.

### 2. Backend

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

Set `MONGO_URI` and a strong `JWT_SECRET` in `.env`.

### 3. Frontend

Open a second terminal:

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Open `http://localhost:5173`.

## API endpoints

### Auth

| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| POST | `/api/auth/register` | No | Create user |
| POST | `/api/auth/login` | No | Login |
| GET | `/api/auth/me` | JWT | Current user |

### Tasks

| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| GET | `/api/tasks` | JWT | List/filter/paginate tasks |
| POST | `/api/tasks` | JWT | Create task |
| GET | `/api/tasks/:id` | JWT | Get one task |
| PUT | `/api/tasks/:id` | JWT | Update task |
| PATCH | `/api/tasks/:id/status` | JWT | Update status |
| DELETE | `/api/tasks/:id` | JWT | Delete task |

Example query:

```text
GET /api/tasks?status=Todo&priority=High&search=landing&page=1&limit=8&sortBy=dueDate&order=asc
```

### Analytics

```text
GET /api/analytics/summary
```

## Design decisions

1. Every task is owned by a user. API queries always scope tasks to `req.user._id`.
2. JWT is stored client-side and attached to API requests through an Axios interceptor.
3. MongoDB indexes cover user + created date, user + status/priority, and title search.
4. Analytics are calculated server-side so the frontend does not need to load every task just to calculate totals.
5. Pagination is handled by the backend to keep the task list scalable.

## Production notes

Before production, add refresh-token rotation or an httpOnly cookie strategy, rate limiting, request validation with a schema library, automated tests, CI/CD, secrets management, and a production MongoDB deployment.
