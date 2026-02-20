# Node.js JWT Authentication API

## Features
- User Signup
- User Login
- JWT Authentication
- Protected Route
- MongoDB Integration
- Password Hashing
- Input Validation
- Secure Error Handling

---

## Setup

1. Clone repository
2. Run:

npm install

3. Create .env file:

PORT=5000
MONGO_URI=mongodb://localhost:27017/authdb
JWT_SECRET=your_secret_key

4. Start server:

npm run dev

---

## API Endpoints

### Signup
POST /api/auth/signup

Body:
{
  "name": "John",
  "description:"xyz",
  "email": "john@example.com",
  "password": "123456"
}

---

### Login
POST /api/auth/login

Body:
{
  "email": "john@example.com",
  "password": "123456"
}

Returns:
{ "email":"xyz@gmail.com"
  "token": "JWT_TOKEN"
}

---

### Protected Route
GET /api/auth/me

Headers:
Authorization: Bearer JWT_TOKEN