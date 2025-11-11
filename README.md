# Store Management System

A full-stack MERN (MongoDB, Express.js, React, Node.js) application for managing a store.

## Project Structure

- `backend/`: Contains the Node.js/Express.js backend.
- `frontend/`: Contains the React.js (Vite) frontend.

## Getting Started

Follow these instructions to set up and run the project on your local machine.

### Prerequisites

Make sure you have the following installed:

- Node.js (LTS version recommended)
- npm (comes with Node.js)
- MongoDB (running locally or accessible via a cloud service like MongoDB Atlas)

### 1. Backend Setup

1.  Navigate to the `backend` directory:
    ```bash
    cd backend
    ```

2.  Install backend dependencies:
    ```bash
    npm install
    ```

3.  Create a `.env` file in the `backend` directory and add the following environment variables:
    ```
    NODE_ENV=development
    PORT=5000
    MONGO_URI=mongodb://localhost:27017/store_management_system
    JWT_SECRET=your_jwt_secret_here
    ```
    *Replace `your_jwt_secret_here` with a strong, random string.*

4.  Seed the database with sample data (optional, but recommended for initial setup):
    ```bash
    npm run seed
    ```

5.  Start the backend server:
    ```bash
    npm run server
    ```
    The backend server will run on `http://localhost:5000`.

### 2. Frontend Setup

1.  Navigate to the `frontend` directory:
    ```bash
    cd frontend
    ```

2.  Install frontend dependencies:
    ```bash
    npm install
    ```

3.  Start the frontend development server:
    ```bash
    npm run dev
    ```
    The frontend application will typically run on `http://localhost:5173` (or another port if 5173 is in use).

## Features

-   **User Authentication:** JWT-based authentication for users and administrators.
-   **Product Management:** Admin users can create, read, update, and delete products.
-   **Order Management:** Admin users can manage orders; regular users can place orders.
-   **User Management:** Admin users can view and manage user accounts.
-   **Responsive UI:** Built with React and styled using Tailwind CSS.

## Technologies Used

-   **Backend:** Node.js, Express.js, MongoDB, Mongoose, JSON Web Token (JWT), bcryptjs, cors.
-   **Frontend:** React.js, Vite, Tailwind CSS, Axios, React Router DOM.
