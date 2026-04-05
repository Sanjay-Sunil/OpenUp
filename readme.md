# CRUD Application - Learning MERN Stack

This is a simple CRUD (Create, Read, Update, Delete) application built using the MERN stack. The purpose of this project is to explore and learn the fundamentals of the MERN stack, including Express.js, MongoDB, and EJS for templating. This project is not intended for production use and is purely for educational purposes.

## Features

- **User Authentication**: Users can register, log in, and log out.
- **Profile Management**: Users can upload a profile picture and view their profile.
- **Post Management**: Users can create, edit, delete, and like posts.
- **File Uploads**: Supports image uploads for user profiles.
- **Session Handling**: Uses cookies and JSON Web Tokens (JWT) for session management.

## Technologies Used

- **Backend**: Node.js with Express.js
- **Database**: MongoDB
- **Templating Engine**: EJS
- **Authentication**: JWT and bcrypt for password hashing
- **File Uploads**: Multer
- **Middleware**: cookie-parser for handling cookies


## Endpoints

### Public Routes
- `GET /` - Home page
- `GET /login` - Login page
- `POST /login` - Authenticate user
- `POST /register` - Register a new user

### Protected Routes (Requires Login)
- `GET /profile` - View user profile
- `POST /upload` - Upload profile picture
- `POST /post` - Create a new post
- `GET /edit/:id` - Edit a post
- `POST /edit/:id` - Update a post
- `GET /delete/:id` - Delete a post
- `GET /like/:id` - Like or unlike a post
- `GET /logout` - Log out the user

## Folder Structure

- **models/**: Contains Mongoose models for users and posts.
- **utils/**: Contains utility files like Multer configuration for file uploads.
- **views/**: Contains EJS templates for rendering pages.
- **public/**: Contains static files like CSS and JavaScript.

## Learning Goals

This project was created to explore the following concepts:
- Building a RESTful API with Express.js
- Using MongoDB for data storage and Mongoose for data modeling
- Implementing user authentication with JWT and bcrypt
- Handling file uploads with Multer
- Using EJS for server-side rendering
- Managing sessions and cookies in a Node.js application

## Future Improvements

- Add client-side validation for forms.
- Implement better error handling and logging.
- Enhance the UI for a better user experience.
- Add support for password reset functionality.
- Integrate a React.js frontend to complete the MERN stack.

## Disclaimer

This project is for learning purposes only and is not intended for production use.

