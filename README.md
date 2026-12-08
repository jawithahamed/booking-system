# BookEasy - Slot Booking API (Backend)

REST API for a slot booking system, built with Node.js, Express, and MongoDB.

## Live API
https://booking-system-7sm4.onrender.com

## Features
- Register and login with hashed passwords (bcrypt)
- JWT authentication and protected routes
- Create bookings and view your own bookings
- Double-booking prevention using a unique database index

## Tech Stack
Node.js, Express, MongoDB, Mongoose, JWT, bcrypt

## API Endpoints
- POST /api/auth/register - create an account
- POST /api/auth/login - log in and receive a token
- POST /api/bookings - create a booking (token required)
- GET /api/bookings/my - list your bookings (token required)

## Frontend Repository
https://github.com/jawithahamed/booking-system-client

## Run Locally
1. Clone this repo
2. Run: npm install
3. Copy .env.example to .env and fill in MONGO_URI and JWT_SECRET
4. Run: node index.js

## Author
Jawith Ahamed