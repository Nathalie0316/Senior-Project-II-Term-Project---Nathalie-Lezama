# Product API Backend

API server built with Node.js, Express, and Sequelize for managing product data with MySQL database integration.

## Prerequisites

- **Node.js** (v14 or higher recommended)
- **MySQL Server** (running and accessible)

## Getting Started

### 1. Database Setup

Create the database in MySQL before running the application. Sequelize will automatically handle table creation.

```sql
CREATE DATABASE IF NOT EXISTS my_store;
```

### 2. Environment Configuration

This project uses environment variables for configuration management.

1. Create a `.env` file in the backend directory

```env
PORT=3001
DB_HOST=localhost
DB_NAME=my_store
DB_USER=your_mysql_username
DB_PASS=your_mysql_password
```

2. Update the values with your MySQL credentials

### 3. Installation

Install all required dependencies:

```bash
npm install
```

This will install:

- `express` - Web framework
- `cors` - Cross-origin resource sharing
- `sequelize` - ORM for database operations
- `mysql2` - MySQL driver
- `dotenv` - Environment variable management

### 4. Running the Server

Start the server with:

```bash
node app.js
```

The server will start on `http://localhost:3001` (or your configured PORT).

## API Endpoints

| Method   | Endpoint        | Description                       |
| -------- | --------------- | --------------------------------- |
| `GET`    | `/products`     | Retrieve all products             |
| `GET`    | `/products/:id` | Retrieve a specific product by ID |
| `POST`   | `/products`     | Create a new product              |
| `PUT`    | `/products/:id` | Update an existing product        |
| `DELETE` | `/products/:id` | Delete a product                  |

### Example Requests

**Get all products:**

```bash
curl http://localhost:3001/products
```

**Create a product:**

```bash
curl -X POST http://localhost:3001/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Product Name","price":29.99,"description":"Product description","category":"Electronics"}'
```

## Features

- RESTful API architecture
- MySQL database integration via Sequelize ORM
- CORS enabled for cross-origin requests
- JSON payload support (up to 10MB)
- Automatic database table synchronization
- Image storage support (BLOB)

## Project Structure

```
backend/
├── app.js          # Main server file
├── package.json      # Dependencies and scripts
├── .env              # Environment variables (create this)
└── README.md         # This file
```
