# Car Sales Website – Phase 2

## Project Description

This project is a full-stack car sales website developed for the CSCI426 Advanced Web Programming course at the Lebanese International University.

The website allows customers to browse available cars, create accounts, log in, and manage their favorites. Administrators can manage the available cars through a dedicated admin dashboard.

Phase 2 extends the original frontend project by introducing a REST API, a PostgreSQL database, user authentication, role-based access control, and online deployment.

## Live Website

- **Frontend:** https://charbelalkhawand.github.io/CSCI426_CarStore_Phase2/
- **Backend API:** https://csci426-carstore-backend.onrender.com/api/cars
- **GitHub Repository:** https://github.com/CharbelAlKhawand/CSCI426_CarStore_Phase2

## Features

### General Features

- Browse available cars with images and specifications.
- View car brands, models, years, horsepower, and prices.
- Responsive design for desktop and mobile.
- Contact form with basic validation.

### Customer Features

- Create an account and log in.
- Access a personal dashboard.
- Add and remove favorite cars.
- Store favorites permanently in the database.
- Log out securely.

### Administrator Features

- Access a protected admin dashboard.
- Add new cars.
- View available cars.
- Update existing car information.
- Delete cars.
- Manage the car inventory.

### Backend and Security Features

- REST API using Express.js.
- PostgreSQL database integration.
- JWT authentication.
- Password hashing using bcrypt.
- Role-based access control.
- Input validation and error handling.
- Parameterized SQL queries.
- Protected API endpoints.

## Website Pages

1. **Home:** Introduces the dealership and its services.
2. **Store:** Displays available cars with their specifications and prices.
3. **Favorites:** Displays cars saved by the authenticated user.
4. **About:** Provides information about the dealership.
5. **Contact:** Allows visitors to enter their contact information and message.
6. **Login:** Allows registered users to access their accounts.
7. **Signup:** Allows new customers to create accounts.
8. **User Dashboard:** Displays customer account information.
9. **Admin Dashboard:** Allows administrators to manage the car inventory.

## Technologies Used

### Frontend

- React
- JavaScript
- HTML
- CSS
- React Router
- Axios
- Vite

### Backend

- Node.js
- Express.js
- PostgreSQL
- node-postgres (pg)
- JSON Web Token (JWT)
- bcryptjs
- dotenv
- CORS
- Nodemon

### Deployment

- Git and GitHub
- GitHub Actions
- GitHub Pages – Frontend hosting
- Render – Backend hosting
- Supabase – PostgreSQL database hosting

## Database Structure

The database contains three related tables:

| Table     | Description                                                    |
| --------- | -------------------------------------------------------------- |
| users     | Stores user accounts, hashed passwords, and roles.             |
| cars      | Stores car information, specifications, images, and prices.    |
| favorites | Stores the relationship between users and their favorite cars. |

### Database Relationships

- One user can have multiple favorites.
- One car can appear in multiple users' favorites.
- The favorites table creates a many-to-many relationship between users and cars.
- Foreign keys maintain referential integrity.
- Unique constraints prevent duplicate favorites.

## API Endpoints

| Method | Endpoint              | Access        |
| ------ | --------------------- | ------------- |
| POST   | /api/auth/signup      | Public        |
| POST   | /api/auth/login       | Public        |
| GET    | /api/cars             | Public        |
| POST   | /api/cars             | Admin         |
| PUT    | /api/cars/:id         | Admin         |
| DELETE | /api/cars/:id         | Admin         |
| GET    | /api/favorites        | Authenticated |
| POST   | /api/favorites        | Authenticated |
| DELETE | /api/favorites/:carId | Authenticated |

## Installation

### Online Access

The project is deployed online and can be accessed without installing anything.

- [Live Website](https://charbelalkhawand.github.io/CSCI426_CarStore_Phase2/)
- [Backend API](https://csci426-carstore-backend.onrender.com/api/cars)
- [GitHub Repository](https://github.com/CharbelAlKhawand/CSCI426_CarStore_Phase2)

### Local Installation

#### Requirements

- [Node.js](https://nodejs.org/en/download)
- [PostgreSQL](https://www.postgresql.org/download/)
- [Git](https://git-scm.com/downloads)

#### Clone the repository

```bash
git clone https://github.com/CharbelAlKhawand/CSCI426_CarStore_Phase2.git
cd CSCI426_CarStore_Phase2
```

#### Backend Setup

```bash
cd backend
npm install
```

Create a PostgreSQL database named `car_store` with the users, cars, and favorites tables.

Create a `.env` file inside the backend directory with the following configuration:

```env
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_postgresql_password
DB_NAME=car_store
JWT_SECRET=your_jwt_secret
```

Start the backend:

```bash
npm run dev
```

Backend URL: http://localhost:5000/api/cars

#### Frontend Setup

Open a separate terminal from the project root:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL: http://localhost:5173/CSCI426_CarStore_Phase2/

Both the frontend and backend must be running for local access.

### 1. Clone the repository

```bash
git clone https://github.com/CharbelAlKhawand/CSCI426_CarStore_Phase2.git
cd CSCI426_CarStore_Phase2
```

### 2. Configure the database

Install PostgreSQL and create a database named `car_store`.

Create the users, cars, and favorites tables according to the database structure.

### 3. Configure the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_database_password
DB_NAME=car_store
JWT_SECRET=your_secret_key
```

Replace the placeholder values with your own credentials.

### 4. Run the backend

```bash
npm run dev
```

The backend will be available at:

http://localhost:5000

### 5. Configure and run the frontend

Open a separate terminal from the project root:

```bash
cd frontend
npm install
npm run dev
```

The frontend will usually be available at:

http://localhost:5173

Both the frontend and backend must be running during local development.

## Project Structure

```text
CSCI426_CarStore_Phase2/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── backend/
│   ├── controllers/
│   ├── routes/
│   ├── services/
│   ├── middleware/
│   ├── db.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── app/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── .gitignore
└── README.md
```

The backend follows a layered architecture that separates routes, controllers, services, and middleware.

## Future Improvements

- Online car purchasing and payment integration.
- Advanced search and filtering.
- Email notifications.
- Car reservation system.
- Improved inventory management.

## Screenshots

## Group Members

- Charbel Al Khawand

## Course Information

**Course:** CSCI426 Advanced Web Programming

**University:** Lebanese International University

**Project:** Phase 2 – Full-Stack Web Application
