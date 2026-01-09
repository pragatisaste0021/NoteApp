# Notes Management Application (MERN Stack)

This is a simple Notes Management application built using the MERN stack.  
The main goal of this project is to understand authentication, protected routes, and basic CRUD operations.

Users can register, log in, and manage their own notes securely.

## What this project does

### Authentication
1. User can register using email and password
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
- A `controllers` folder includes all User and Note related CRUD operations.
- A `middleware` folder is used for JWT authentication and route protection.
- The `index.js` file is the entry point of the backend server.
- Environment variables are managed using a `.env` file.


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
1. POST /api/notes → Create a note

2. GET /api/notes → Get all notes of logged-in user

3. DELETE /api/notes/:id → Delete a note


JWT token must be sent in headers:

-> Authorization: Bearer <token>

----------------------------------------------------------------------------------------------------------------------


# Notes Management Application – Frontend (React)

This is the frontend part of the Notes Management application built using React.  
It provides a simple user interface for authentication and managing notes.

The frontend communicates with the backend APIs using Axios and handles JWT-based authentication.

## What this frontend does

### Authentication
1. User can register with email and password
2. User can log in and receive a JWT token
3. Token is stored in localStorage after login
4. User is redirected based on authentication status

### Notes Dashboard
1. User can add a new note with title and description
2. User can view all their notes in a list
3. User can delete their notes
4. Notes are accessible only when a valid token is present
5. User can log out, which clears the token

## Technologies Used

- React
- React Router DOM
- Axios
- CSS (basic styling)

## Project Structure (Frontend)

The frontend is organized in a simple and understandable way.

- A `pages` folder contains Login, Register, and Notes components.
- A `services` folder contains Axios configuration for API calls.
- A `styles` file is used for basic UI styling.
- The `App.js` file manages routing.
- `index.js` is the entry point of the React application.

## API Integration

All API calls are made using Axios.

- Base URL is configured in a single file.
- JWT token is attached to requests using Axios interceptors.
- Protected routes are accessible only after login.

## How to Run the Frontend

```VS Code
cd client
npm start


Frontend will start on:
http://localhost:3000


## Authentication Flow

1. User logs in
2. JWT token is received from backend
3. Token is stored in localStorage
4. User is redirected to Notes Dashboard
5. On logout, token is removed and user is redirected to Login page


Important Note

If the token is missing or invalid, the user is automatically redirected to the login page and cannot access the notes dashboard.

