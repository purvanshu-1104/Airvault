# AirVault

A MERN Stack e-commerce platform for HVAC spare parts.

## Task 1 - Frontend Setup

Status: Completed

## Technologies

- React.js
- Vite 5.2.14
- Tailwind CSS
- Axios
- Zustand

## Project Structure

- web/public-website
- web/user-panel
- web/web-admin
- web/shared-ui

## Application Ports

- Public Website: 5173
- User Panel: 5174
- Admin Panel: 5175

## How to Run

Navigate to the respective application folder and run:

npm install

npm run dev

## Task 1 Completion

All frontend applications are configured and running successfully.

## Task 2 – Common Layout Components

### Objective

Develop reusable and responsive UI components for the AirVault Public Website, User Panel, and Admin Panel using React.js and Tailwind CSS.

### Components Implemented

| Component | Description |
|---|---|
| Header | Responsive navigation bar with brand name and mobile hamburger menu. |
| Footer | Company information, Guildford location, ABN field and copyright. |
| Button | Reusable primary button with customizable labels and click events. |
| Input | Reusable text input with customizable labels and placeholders. |
| Modal | Reusable popup dialog with multiple closing options. |
| CallButton | Fixed floating call button for customer support. |

### Shared UI Structure

```text
web/shared-ui/
├── components/
│   ├── Header.jsx
│   ├── Footer.jsx
│   ├── Button.jsx
│   ├── Input.jsx
│   ├── Modal.jsx
│   └── CallButton.jsx
└── index.js
```

### Application Integration

| Application | Port |
|---|---|
| Public Website | 5173 |
| User Panel | 5174 |
| Admin Panel | 5175 |

### Testing

- [x] Desktop responsiveness
- [x] Mobile responsiveness
- [x] Hamburger navigation
- [x] Modal opening and closing
- [x] Button click events
- [x] Text input functionality
- [x] Shared component integration
- [x] Tailwind CSS styling

### Technologies Used

- React.js
- Vite 5.2
- Tailwind CSS
- JavaScript
- React Hooks

### Backend API

No backend API or database integration is required for this task. Product and profile forms are frontend demonstrations only.

### Pending Configuration

- Official company ABN
- Official contact

---

## Week 1: Setup and Authentication

### Frontend

- React workspace using Vite 5.2
- Public Website
- User Panel
- Web Admin Panel
- Shared UI Components
- Responsive Header and Footer
- Button, Input and Modal components
- Tailwind CSS, Axios and Zustand

### Backend

- Express.js server setup
- MongoDB connection using Mongoose
- CORS configuration
- Rate limiter (100 requests per 15 minutes)
- User model with user and admin roles
- User registration and login
- Password hashing using bcryptjs
- JWT token generation
- API health check
- Input validation and error handling

### Backend Folder Structure

```text
backend/
├── config/
│   └── db.js
├── controllers/
│   └── authController.js
├── middleware/
│   └── rateLimiter.js
├── models/
│   └── User.js
├── routes/
│   └── authRoutes.js
├── .env.example
├── package.json
├── package-lock.json
└── server.js
```

### Backend Installation

```bash
cd backend
npm install
```

Create a `.env` file using `.env.example`.

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/airvault
JWT_SECRET=your_jwt_secret_here
```

Replace the placeholder with a securely generated secret.
Ensure MongoDB is running locally.

### Run Backend

```bash
npm run dev
```

Server URL: http://localhost:5000

### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/health | Server health check |
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login user |

### Testing Results

- MongoDB Connection: Passed
- User Registration: Passed
- User Login: Passed
- Duplicate User Validation: Passed
- Invalid Password Validation: Passed
- Password Hashing: Verified
- JWT Token Generation: Passed
- CORS (Port 5173): Passed
- Rate Limiter: Passed
- Health Check: Passed
- Backend npm Audit: 0 known vulnerabilities

### Implementation Status

Week 1 setup and authentication backend completed.

Frontend authentication integration and protected API
routes are not included in this implementation.