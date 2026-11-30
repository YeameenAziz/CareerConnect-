# CareerConnect – MERN Stack Job Portal

CareerConnect is a full-stack job portal application developed using the MERN stack. It connects job seekers with recruiters and provides a platform to explore job opportunities, submit applications and manage job listings.

## Features

### General Features
- Responsive Home Page with featured job listings
- Browse all available job opportunities
- View detailed information about individual jobs
- User registration and login
- JWT-based authentication
- Role-based access control
- Contact Us page

### Applicant Features
- Register and log in as an applicant
- Browse and explore job listings
- Apply for available jobs with a cover letter
- Prevent duplicate job applications
- Update personal profile information
- View previously submitted applications and their statuses

### Recruiter Features
- Log in as a recruiter
- Create new job listings
- Edit and delete own job posts
- Manage job listings through the recruiter dashboard
- Prevent unauthorized access to other recruiters' job posts

## Technologies Used

### Frontend
- React.js
- Vite
- Tailwind CSS
- React Router DOM
- Zustand
- Axios
- React Hot Toast
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- Bcrypt.js
- dotenv

## Project Structure

```text
CareerConnect/
│
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── layouts/
│       ├── pages/
│       ├── services/
│       ├── store/
│       └── App.jsx
│
├── server/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── config/
│   └── server.js
│
└── README.md
```

## Installation and Setup

### Prerequisites
- Node.js and npm
- MongoDB database
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/YeameenAziz/CareerConnect-.git
cd CareerConnect-
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory and configure the required environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Use the exact MongoDB environment variable name configured in your backend connection file.

Start the backend server:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd client
npm install
npm run dev
```

The frontend will be available at:

```text
http://localhost:5173
```

The backend runs at:

```text
http://localhost:5000
```

## Authentication and Authorization

CareerConnect uses JSON Web Tokens (JWT) for authentication and role-based authorization.

- Applicants can register through the registration page.
- Recruiters can log in using their recruiter accounts.
- Protected routes restrict dashboard access based on user roles.
- Recruiters can only modify or delete their own job listings.
- Applicants can submit job applications and manage their profiles.

## Author

Developed as a MERN Stack Final Assignment.
