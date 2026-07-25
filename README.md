# LeadDesk Mini

LeadDesk Mini is a full-stack lead management application built using the MERN stack.

The application allows users to submit leads through a public landing page and provides a secure admin dashboard where authenticated admins can view, search, and update lead information.

This project includes frontend development, backend APIs, database integration, authentication, and production deployment.

---

# Features

## Public Side

- Public landing page
- Lead submission form
- Fields:
  - Name
  - Email
  - Budget Range
  - Message
- Client-side validation
- Server-side validation
- Success and error notifications

## Admin Side

- Secure admin login
- JWT-based authentication
- HTTP-only cookie authentication
- Protected admin routes
- Admin dashboard
- View submitted leads
- Search leads by name or email
- Update lead status:
  - New
  - Contacted
  - Closed

---

# Tech Stack

## Frontend

- React.js
- Vite
- Tailwind CSS
- Axios
- React Router
- React Hot Toast

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- Cookie Parser

## Deployment

- Render

---

# Data Model

## User Collection

Stores admin account information.

Fields:

```
name
email
password
```

Passwords are securely hashed using bcrypt before storing in the database.

---

## Lead Collection

Stores lead submissions from the public form.

Fields:

```
name
email
budget
message
status
createdAt
updatedAt
```

Status values:

```
New
Contacted
Closed
```

---

# Authentication Approach

Admin authentication is implemented using JWT and HTTP-only cookies.

Authentication flow:

1. Admin enters email and password.
2. Backend verifies the credentials.
3. Password is compared using bcrypt.
4. JWT token is generated after successful login.
5. Token is stored in an HTTP-only cookie.
6. Protected routes verify the token before allowing access.

The admin dashboard cannot be accessed without authentication.

---

# Deployment

The application is deployed on Render.

The frontend and backend are deployed together. The React production build is served by the Express server.

## Live Application

Landing Page:

```
https://lead-desk-1sgo.onrender.com
```

## Admin Dashboard

Admin URL:

```
https://lead-desk-1sgo.onrender.com/admin
```

---

# Installation

## Clone Repository

```bash
git clone <repository-url>
cd LeadDesk-Mini
```

---

## Backend Setup

```bash
cd server
npm install
npm run dev
```

---

## Frontend Setup

```bash
cd client
npm install
npm run dev
```

---

# Environment Variables

Create a `.env` file inside the server folder.

```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

---

# Test Credentials

Admin Login:

Email:

```
admin@gmail.com
```

Password:

```
Admin@12345
```

---

# AI Usage

I used AI tools during development to understand concepts, debug issues, and improve implementation decisions.

AI helped me with troubleshooting deployment issues, reviewing authentication implementation, and improving documentation structure.

After using AI suggestions, I reviewed and modified the solutions according to my project requirements, tested the application, and made independent decisions about the final implementation.

---

# Project Credit

Built for Digital Heroes Training Task.