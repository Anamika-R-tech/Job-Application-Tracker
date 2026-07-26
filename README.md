# Job Application Tracker

A full-stack web application for tracking job applications throughout the hiring process.

Users can add, view, search, filter, update, and delete job applications from a single dashboard.

## Features

- Add new job applications
- View all applications
- Search applications by company name or role
- Filter applications by status
- Update application details
- Delete applications
- Track application stages such as Applied, Interview, Selected, and Rejected
- RESTful backend APIs

## Tech Stack

### Frontend

- React.js
- Vite
- Axios
- CSS

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose

### Tools

- Git and GitHub
- Postman
- Visual Studio Code

## Backend API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/applications` | Add a new application |
| GET | `/api/applications` | Get all applications |
| GET | `/api/applications/:id` | Get an application by ID |
| PUT | `/api/applications/:id` | Update an application |
| DELETE | `/api/applications/:id` | Delete an application |
| GET | `/api/applications?search=value` | Search applications |
| GET | `/api/applications?status=value` | Filter applications by status |

## Project Status

- Backend CRUD APIs: Completed
- Search and status filter: Completed
- Frontend development: In progress
- Deployment: Pending

## Installation

Clone the repository:

```bash
git clone https://github.com/Anamika-R-tech/Job-Application-Tracker.git