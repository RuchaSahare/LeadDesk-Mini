# LeadDesk Mini

LeadDesk Mini is a full-stack lead management application built using the MERN stack.

The application allows users to submit leads through a public landing page and provides an admin dashboard to securely manage, search, and update lead information.

---

## Features

- Public landing page
- Lead submission form
- Client-side validation
- Server-side validation
- MongoDB database integration
- Admin login using JWT authentication
- HTTP-only cookie-based authentication
- Protected admin routes
- Admin dashboard
- Search leads by name or email
- Update lead status:
  - New
  - Contacted
  - Closed

---

## Tech Stack

### Frontend

- React
- Vite
- Tailwind CSS
- Axios
- React Router
- React Hot Toast

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- Cookie Parser

---

## Data Model

### User


- name
- email
- password

### Lead

- name
- email
- budget
- message
- status
- createdAt
- updatedAt

## Authentication

Admin authentication uses JWT.

After successful login:

- JWT token is generated
- Token is stored in an HTTP-only cookie
- Protected routes verify the token before allowing access

## Installation

### Backend

```bash
cd server
npm install
npm run dev
```

### Frontend

```bash
cd client
npm install
npm run dev
```

## Environment Variables

Backend

```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

## Live Demo

Landing Page:

https://leaddesk-mini-1-ze6a.onrender.com

Admin:
https://leaddesk-mini-1-ze6a.onrender.com/admin



## Test Credentials

Email:

```
admin@gmail.com
```

Password:

```
Admin@12345
```