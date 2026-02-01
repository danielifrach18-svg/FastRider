# 🎢 The Jungle™ FastRider Backend Service

Welcome to The Jungle™ Amusement Park! This service is a robust Node.js backend designed to solve the problem of long waiting lines by allowing guests to reserve FastRider time slots for their favorite attractions.

## 🚀 Key Technical Features

### 1. FastRider Booking Logic & Concurrency

The system implements the FastRider rules strictly as defined:

- **Daily Capacity:** Each supported attraction is limited to exactly 100 tickets per day.
- **Even Distribution:** Tickets are split evenly across N time slots (e.g., 20 slots of 30 minutes, each with 5 tickets).
- **Atomic Transactions:** Bookings use Sequelize transactions and **Row-Level Locking** (`SELECT FOR UPDATE`) to prevent overbooking during high concurrent traffic.
- **Fair Usage:** A user can only hold **one active FastRider ticket** at a time.

### 2. Custom Authentication System

Designed from scratch (no turn-key providers) as per requirements:

- **JWT Based:** Secure token generation and session integrity.
- **Verification Logic:** Generates a verification code and prints it to server logs (simulating SMS verification).
- **Security Awareness:** Protection against expired codes and invalid tokens.

### 3. Park Information API

- **Area Management:** Browse the park by areas (e.g., Gibbon Island, Capuchin Hills).
- **Search & Filter:** Advanced filtering by type (attractions/stands/restaurants), wait time, and rating.
- **Text Search:** Full-text search support for finding specific venues.

---

## 🛠 Tech Stack

- Node.js
- **Framework:** Express.js
- **ORM:** Sequelize
- **Database:** PostgreSQL (Relational)
- **Language:** TypeScript

---

## ⚙️ Installation & Setup

### 1. Prerequisites

- Node.js (v18+)
- PostgreSQL instance

### 2. Environment Variables

Create a `.env` file in the root with your configuration:

```env
PORT=8080
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=1995
DB_NAME=fastrider
JWT_SECRET=secret_key
```

### 3. Run the App

# Install dependencies

npm install

# Start the server (Development mode)

npm run dev

### API Documentation (Main Endpoints)

Method,Endpoint,Description
POST - /api/user/register - register/verify using name & verification code (see logs)
GET - /api/park/areas - Retrieve list of all park areas
GET - /api/park/venues - List venues with search, filter, and sort
POST - /api/fastrider/book - Book the nearest available slot for an attraction

### AI Assistance

Tools Used:

Gemini: Used for architectural design, debugging, and documentation

How it helped:

Architecture & Boilerplate: Generating the initial Sequelize models.

Transaction Logic: Brainstorming how to implement the "One active ticket per user" rule and the slot distribution math.

Documentation: Drafting the API documentation and the project's README.

### Main Prompts Used

"How do I split 100 tickets evenly across 20 time slots of 30 minutes between 09:00 and 19:00 using Sequelize?"

"How do I prevent two users from booking the last available ticket at the exact same time in PostgreSQL using Sequelize?"

"Can you help me write a clear and professional README for this take-home assignment, including setup instructions and assumptions?"
