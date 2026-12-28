# Notes and Task Management REST API

**Student:** Aryaman Bhardwaj  
**Domain:** Backend Development

**Live API:** https://notes-task-api-1paf.onrender.com  
**GitHub:** https://github.com/aryaman-bhardwaj-dev/notes-task-api

## 1. Overview

A RESTful backend application built using Node.js, Express.js, and MongoDB. It provides APIs to create, retrieve, update, and delete notes.

The application also supports filtering, title search, sorting, pagination, request validation, and centralized error handling.

## 2. Tech Stack

| Technology        | Version / Purpose  |
| ----------------- | ------------------ |
| Node.js           | v24.8.0            |
| Express.js        | 5.3.0              |
| MongoDB Atlas     | Cloud database     |
| Mongoose          | 9.13.6             |
| dotenv            | 18.0.10            |
| express-validator | Request validation |
| nodemon           | 3.1.11             |
| Git & GitHub      | Version control    |

## 3. Features

### Modules

- [x] Module 1: Server and Database Setup
- [x] Module 2: CRUD Operations
- [x] Module 3: Validation and Error Handling
- [x] Module 4: Query Features

### Additional features

- Create, retrieve, update, and delete notes.
- Filter notes by completion status.
- Search notes by title (case-insensitive).
- Sort notes by creation date.
- Paginate API results.
- Validate request bodies and MongoDB IDs.
- Centralized error handling.

## 4. Screenshots

API testing screenshots can be added here.

## 5. Getting Started

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Git

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/aryaman-bhardwaj-dev/notes-task-api.git
   ```

2. Navigate to the project:

   ```bash
   cd notes-task-api
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a `.env` file using `.env.example` as a reference.

5. Configure the environment variables.

6. Start the development server:

   ```bash
   npm run dev
   ```

The API runs on the configured port.

## 6. Environment Variables

| Variable  | Description                     |
| --------- | ------------------------------- |
| PORT      | Server port                     |
| MONGO_URI | MongoDB Atlas connection string |

Never commit your actual `.env` file or database credentials.

## 7. API Reference

**Production Base URL:** https://notes-task-api-1paf.onrender.com

| Method | Route               | Auth | Description    |
| ------ | ------------------- | ---- | -------------- |
| GET    | `/health`           | No   | Health check   |
| POST   | `/api/v1/notes`     | No   | Create a note  |
| GET    | `/api/v1/notes`     | No   | Retrieve notes |
| PATCH  | `/api/v1/notes/:id` | No   | Update a note  |
| DELETE | `/api/v1/notes/:id` | No   | Delete a note  |

### Query Parameters

| Parameter | Example             | Description                 |
| --------- | ------------------- | --------------------------- |
| completed | `true` / `false`    | Filter by completion status |
| title     | `Node`              | Search by title             |
| sort      | `latest` / `oldest` | Sort by creation date       |
| page      | `1`                 | Page number                 |
| limit     | `5`                 | Results per page            |

### Example Request

```bash
curl "https://notes-task-api-1paf.onrender.com/api/v1/notes?completed=true&sort=latest&page=1&limit=5"
```

### Example POST Body

```json
{
  "title": "Learn Node.js",
  "content": "Building a REST API",
  "completed": false
}
```

## 8. Tests

API endpoints and validation scenarios have been manually tested using curl.

Verified scenarios:

- CRUD operations.
- Request validation.
- Invalid MongoDB IDs.
- Malformed JSON.
- Filtering and title search.
- Sorting and pagination.
- Live deployment health check.
- Live database connectivity.

Automated tests have not yet been configured.

## 9. Known Limitations

- Authentication and authorization are not implemented.
- Notes are stored in a shared collection, not associated with individual users.
- Automated tests are not configured.
- The application uses Render's free instance, which may spin down after inactivity.
