Cab Booking Application
 A full-stack MERN (MongoDB, Express.js, React, Node.js) application for booking cabs, with user and admin functionalities. Users can sign up, log in, view available service areas, and book cabs. Admins can manage users and service areas via dedicated pages.

 ## Features
 - **User Features**:
   - Sign up with name, email, phone number, address, and password.
   - Log in to access the home page and booking functionality.
   - View available service areas on the home page.
   - Book a cab by selecting a date, time, and area.
 - **Admin Features**:
   - Admin-specific navbar with `Home`, `Users`, and `Areas` links.
   - Manage users (view name, email, phone, address, role) at `/admin/users`.
   - Manage service areas (add/list) at `/admin/areas`.
 - **Security**:
   - JWT authentication for login and admin routes.
   - Public `/api/areas` endpoint; admin-only `/api/users` and `POST /api/areas`.
 - **Styling**: Bootstrap for responsive UI with navbar, forms, and alerts.

 ## Prerequisites
 - **Node.js**: Version 14 or higher (download from [nodejs.org](https://nodejs.org)).
 - **MongoDB**: Local installation or MongoDB Atlas (download from [mongodb.com](https://www.mongodb.com)).
 - **Git**: For cloning the repository (download from [git-scm.com](https://git-scm.com)).
 - **npm**: Comes with Node.js for package management.

 ## Installation

 1. **Clone the Repository**:
    ```bash
    git clone https://github.com/your-username/cab-booking-app.git
    cd cab-booking-app
    ```

 2. **Install Backend Dependencies**:
    ```bash
    cd server
    npm install
    ```

 3. **Set Up Environment Variables**:
    - Create a `server/.env` file:
      ```bash
      echo JWT_SECRET=your-secure-secret-key-2025 > .env
      ```
    - Replace `your-secure-secret-key-2025` with a strong, unique key (e.g., 32 characters).

 4. **Install Frontend Dependencies**:
    ```bash
    cd ../client
    npm install
    ```

 5. **Set Up MongoDB**:
    - Install MongoDB locally or use MongoDB Atlas.
    - Start MongoDB locally:
      ```bash
      mongod
      ```
      Or (Windows):
      ```bash
      net start MongoDB
      ```
    - Ensure MongoDB is running on `mongodb://localhost:27017`.

 ## Running the Application

 1. **Start the Backend**:
    ```bash
    cd server
    npm start
    ```
    - Expect: `MongoDB connected` and `Server running on port 5000`.

 2. **Start the Frontend**:
    ```bash
    cd ../client
    npm start
    ```
    - Expect: Browser opens `http://localhost:3000`.

 ## Usage

 1. **Home Page** (`http://localhost:3000`):
    - View available service areas (e.g., `Downtown`, `Suburbs`) in a list.
    - If no areas, see: “No service areas available. Contact an admin to add areas.”

 2. **Sign Up** (`/signup`):
    - Enter name, email, phone number, address (optional), and password.
    - Example: `name: "John Doe"`, `email: "testuser@example.com"`, `phoneNumber: "555-123-4567"`, `address: "789 Test Rd"`, `password: "test123"`.
    - Redirects to `/` with navbar showing `Home`, `Book a Cab`, and user email.

 3. **Log In** (`/login`):
    - Use credentials (e.g., `testuser@example.com`, `test123`).
    - Non-admins redirect to `/`; admins redirect to `/admin/users`.

 4. **Admin Features**:
    - Log in as admin (e.g., `admin2@example.com`, `admin123`).
    - Navbar shows `Home`, `Users`, `Areas`.
    - `/admin/users`: View user details (name, email, phone, address, role).
    - `/admin/areas`: Add/list service areas (e.g., `Uptown`).

 5. **Book a Cab** (`/booking`):
    - Log in as a non-admin, select date, time, and area.
    - Example: `2025-08-03`, `16:00`, `Uptown`.

 6. **Test Database**:
    ```bash
    mongosh mongodb://localhost:27017/cab_booking
    db.users.find().pretty()
    db.areas.find().pretty()
    db.bookings.find().pretty()
    ```

 7. **API Testing**:
    ```bash
    curl -X POST http://localhost:5000/api/auth/signup -H "Content-Type: application/json" -d '{"name":"Jane Smith","email":"testuser19@example.com","phoneNumber":"555-987-6543","address":"456 Test Ln","password":"test123"}'
    curl -X POST http://localhost:5000/api/auth/login -H "Content-Type: application/json" -d '{"email":"admin2@example.com","password":"admin123"}'
    curl http://localhost:5000/api/areas
    curl -H "Authorization: Bearer <admin-token>" http://localhost:5000/api/users
    ```

 ## Troubleshooting
 - **Backend Errors**:
   - Check `server` terminal for logs (e.g., `MongoDB connection error`).
   - Ensure `server/.env` has `JWT_SECRET`.
   - Clear cache:
     ```bash
     npm cache clean --force
     cd server
     npm install
     npm start
     ```
 - **404 for `/api/areas`**:
   - Verify `app.use('/api/areas', areasRoutes);` in `server/index.js`.
   - Restart backend: `npm start`.
 - **500 for `/api/auth/login` or `/signup`**:
   - Check Network tab (F12 > Network) for response details.
   - Ensure `dotenv` is installed (`npm install dotenv`) and loaded in `server/index.js`.
 - **MongoDB Issues**:
   - Confirm MongoDB is running: `mongosh mongodb://localhost:27017`.
   - Update users if needed:
     ```bash
     db.users.updateMany(
       { name: { $exists: false } },
       { $set: { name: "Unknown", phoneNumber: "000-000-0000" } }
     );
     ```

 ## Project Structure
 ```
 cab-booking-app/
 ├── client/                # React frontend
 │   ├── src/
 │   │   ├── components/Navbar.js
 │   │   ├── pages/Home.js
 │   │   ├── pages/Login.js
 │   │   ├── pages/Signup.js
 │   │   ├── pages/Booking.js
 │   │   ├── pages/AdminUsers.js
 │   │   ├── pages/AdminAreas.js
 │   │   └── App.js
 │   └── package.json
 ├── server/                # Express backend
 │   ├── models/
 │   │   ├── User.js
 │   │   ├── Area.js
 │   │   └── Booking.js
 │   ├── routes/
 │   │   ├── auth.js
 │   │   ├── areas.js
 │   │   ├── users.js
 │   │   └── bookings.js
 │   ├── .env
 │   ├── index.js
 │   └── package.json
 ├── .gitignore
 └── README.md
 ```

 ## Security Notes
 - Install `bcrypt` for password hashing:
   ```bash
   cd server
   npm install bcrypt
   ```
 - Update `server/routes/auth.js` to hash passwords before saving.
 - Keep `JWT_SECRET` secure and unique.

 ## Contributing
 - Fork the repository, make changes, and submit a pull request.
 - Report issues via GitHub Issues.

 ## License
 MIT License
