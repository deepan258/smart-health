# Smart Health Tracker

A full-stack web application that integrates wearable device data and provides real-time health monitoring.

## Features

- **User Authentication**: Secure login and registration using JWT and bcrypt.
- **Wearable Integration**: Simulate data synchronization from wearable devices.
- **Real-time Dashboard**: Interactive charts and graphs for health metrics (Heart Rate, Steps, Sleep).
- **Health Insights**: Automated alerts for abnormal health data.
- **Responsive Design**: Built with React and Tailwind CSS for a seamless experience across devices.

## Tech Stack

- **Frontend**: React, Vite, Tailwind CSS, Chart.js, React Router
- **Backend**: Node.js, Express, MongoDB, JSON Web Token (JWT)

## Getting Started

### Prerequisites

- Node.js installed
- MongoDB installed and running locally on port 27017

### Installation

1.  **Clone the repository** (if applicable)

2.  **Setup the Backend**
    ```bash
    cd backend
    npm install
    # Create a .env file if it doesn't exist (see .env.example or below)
    npm run dev
    ```

    **Backend .env variables:**
    ```
    NODE_ENV=development
    PORT=5000
    MONGO_URI=mongodb://localhost:27017/smarthealthtracker
    JWT_SECRET=your_jwt_secret
    ```

3.  **Setup the Frontend**
    ```bash
    cd frontend
    npm install
    npm run dev
    ```

4.  **Access the App**
    Open [http://localhost:5173](http://localhost:5173) in your browser.

## Usage

1.  Register a new account.
2.  Login to access the dashboard.
3.  Click "Sync Device" to simulate incoming data from a wearable.
4.  View charts updating with the new data.
