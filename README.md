# Backend Developer  Assignment

This is a Backend Developer  assignment. The main focus of this project is backend development, including JWT-based authentication and role-based authorization, with a minimal frontend to interact with the APIs.

## Tech Stack

Backend technologies used in this project include Node.js, Express.js, MongoDB, Mongoose, JWT (JSON Web Token), bcryptjs, and Swagger for API documentation.  
Frontend is built using React.js (Create React App), Tailwind CSS, and Axios.

## Authentication and Authorization

The application supports user registration and login using JWT authentication. Passwords are securely hashed using bcrypt before storing in the database. Each JWT token contains the user role (`user` or `admin`). Role-based authorization is enforced strictly on the backend using middleware. Certain routes are accessible only to admin users, and normal users are blocked with proper authorization errors.

## Features

On the backend, the project includes user registration and login APIs, JWT-based authentication, role-based access control for admin and user roles, CRUD APIs for tasks, protected routes using middleware, MongoDB schema design, API versioning using `/api/v1`, and complete API documentation using Swagger.

On the frontend, the project provides a basic user interface for registration and login, JWT token storage and usage for protected API calls, a protected dashboard, task creation and viewing functionality, and a simple, clean UI built using Tailwind CSS.

## API Documentation

Swagger UI is available at the following URL:

http://localhost:5000/api-docs

All APIs can be tested directly using Swagger, including protected routes through the Authorize feature.

## How to Run the Project

To run the backend, navigate to the backend directory, install dependencies, and start the server. Create a `.env` file in the backend directory and add the required environment variables.

Backend setup commands:

cd Backend  
npm install  
npm run dev  

Environment variables:

PORT=5000  
MONGO_URI=your_mongodb_connection_string  
JWT_SECRET=your_secret_key  

To run the frontend, navigate to the frontend directory, install dependencies, and start the development server.

Frontend setup commands:

cd frontend  
npm install  
npm start  

The frontend will run on:

http://localhost:3000

## Assignment Status

All backend APIs are implemented and working correctly. JWT-based authentication and role-based authorization are fully implemented. Frontend integration is completed with a minimal UI. Swagger documentation is available for testing and verification. 

## Author

Arpit Gupta
