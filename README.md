# 🎓 Student Management API

A RESTful Backend API built using **Node.js, Express.js, MongoDB Atlas, and Mongoose**. This project demonstrates backend development concepts such as CRUD operations, MVC architecture, authentication, authorization, middleware, validation, error handling, and MongoDB integration.

---

## 🚀 Features

### Student Management

* Create Student
* Get All Students
* Get Student By ID
* Update Student
* Delete Student

### Authentication & Security

* User Registration
* User Login
* Password Hashing using BcryptJS
* JWT Authentication
* Protected Routes

### Backend Concepts Implemented

* Express Routing
* Middleware
* Custom Middleware
* Error Handling Middleware
* MongoDB Atlas Integration
* Mongoose Models & Schemas
* MVC Architecture
* Request Validation
* Environment Variables

### Advanced Features

* Search Students
* Filter Students
* Pagination
* Role-Based Authorization (Admin/User)
* File Upload Support (Multer)

---

# 🛠️ Tech Stack

### Backend

* Node.js
* Express.js

### Database

* MongoDB Atlas
* Mongoose

### Authentication

* JSON Web Token (JWT)
* BcryptJS

### File Upload

* Multer

### Environment Management

* Dotenv

---

# 📂 Project Structure

student-management-api/

├── controllers/

│ ├── authController.js

│ └── studentController.js

│

├── middleware/

│ ├── authMiddleware.js

│ ├── adminMiddleware.js

│ └── errorHandler.js

│

├── models/

│ ├── User.js

│ └── Student.js

│

├── routes/

│ ├── authRoutes.js

│ └── studentRoutes.js

│

├── uploads/

├── .env

├── .gitignore

├── package.json

└── server.js

---

# 📦 Installation

Clone the repository

```bash
git clone https://github.com/your-username/student-management-api.git
```

Move into the project folder

```bash
cd student-management-api
```

Install dependencies

```bash
npm install
```

Create a .env file

```env
PORT=3000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key
```

Start the server

```bash
node server.js
```

Server will run on:

```text
http://localhost:3000
```

---

# 📦 Required Packages

Install all required packages:

```bash
npm install express mongoose dotenv bcryptjs jsonwebtoken multer
```

Development dependency:

```bash
npm install nodemon --save-dev
```

Optional:

```bash
npm install swagger-ui-express
```

---

# 🔑 Authentication APIs

## Register User

POST /register

Request Body:

```json
{
  "name": "Sadhana",
  "email": "sadhana@gmail.com",
  "password": "123456"
}
```

---

## Login User

POST /login

Request Body:

```json
{
  "email": "sadhana@gmail.com",
  "password": "123456"
}
```

Response:

```json
{
  "token": "JWT_TOKEN"
}
```

---

# 🎓 Student APIs

## Create Student

POST /students

```json
{
  "name": "Sadhana",
  "department": "AI&DS"
}
```

---

## Get All Students

GET /students

---

## Get Student By ID

GET /students/:id

---

## Update Student

PUT /students/:id

---

## Delete Student

DELETE /students/:id

---

# 🔒 Protected Routes

Send JWT Token in headers:

```text
Authorization: Bearer YOUR_TOKEN
```

Example:

```http
GET /profile
```

Only authenticated users can access protected routes.

---

# 🧠 Concepts Demonstrated

* REST API Development
* CRUD Operations
* Express Middleware
* Custom Middleware
* Error Handling
* MongoDB Atlas
* Mongoose ODM
* Authentication & Authorization
* JWT Tokens
* Password Hashing
* MVC Architecture
* Environment Variables
* Pagination & Filtering

---

# 🔮 Future Improvements

* Email Verification
* Password Reset
* Refresh Tokens
* API Documentation using Swagger
* Cloudinary Image Upload
* Docker Support
* Unit Testing using Jest
* CI/CD Pipeline

---

# 👩‍💻 Author

Sadhana Shree

B.Tech Artificial Intelligence & Data Science

Passionate about Backend Development, Full Stack Development, AI, and Building Real-World Applications.
