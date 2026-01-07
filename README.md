# Notes Management Application (MERN Stack)

This is a simple Notes Management application built using the MERN stack.  
The main goal of this project is to understand authentication, protected routes, and basic CRUD operations.

Users can register, log in, and manage their own notes securely.

## What this project does

### Authentication
1. User can register using email and password2
2. User can log in and receive a JWT token
3. All notes APIs are protected using JWT authentication

### Notes
1. User can create a note with title and description
2. User can see only their own notes
3. User can delete their notes
4. Notes cannot be accessed without a valid token

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (JSON Web Token)
- bcryptjs
- React (Frontend)

## Project Structure (Backend)

The backend of the project is organized in a simple and clean way.

- A `config` folder is used to store the MongoDB connection logic.
- A `models` folder contains Mongoose schemas for User and Note.
- A `routes` folder includes authentication routes and note-related routes.
- A `middleware` folder is used for JWT authentication and route protection.
- The `index.js` file is the entry point of the backend server.
- Environment variables are managed using a `.env` file.

This structure helps keep the code readable and easy to maintain.

## Environment Variables

Create a `.env` file inside the server folder and add:

- PORT
- DB_USER
- DB_PASSWORD
- JWT_SECRET_KEY

The `.env` file is not pushed to GitHub.  
`.env.example` is provided for reference.

## How to Run the Backend


```VS Code

cd note-server
npm run dev


Server will start on:
http://localhost:3001


## API Endpoints

A. Authentication
1. POST /api/auth/register → Register a new user

2. POST /api/auth/login → Login user


B. Notes (Protected Routes)
4. POST /api/notes → Create a note

5. GET /api/notes → Get all notes of logged-in user

6. DELETE /api/notes/:id → Delete a note


JWT token must be sent in headers:

-> Authorization: Bearer <token>


