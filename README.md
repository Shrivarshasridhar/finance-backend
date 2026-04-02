 # Finance Data Processing and Access Control Backend

 # Project Overview

This project is a backend system for a finance dashboard that manages financial records, user roles, and access control. It is designed with a clean architecture focusing on scalability, maintainability, and proper separation of concerns.

The system allows different users (Admin, Analyst, Viewer) to interact with financial data based on their roles, ensuring secure and controlled access.



 # Features

 # Authentication & Authorization

 * JWT-based authentication
 * Secure login and registration
 * Role-based access control 

#  User Management

* user register and login
* Roles Assignment such as viewer , Analyst , Admin 
* Activate / deactivate users
* Admin-only user management

#  Financial Records Management

* Create, update, delete records
* View records with filtering
* Soft delete functionality
* Search by category
* Pagination

#  Dashboard & Analytics

* Total income
* Total expenses
* Net balance
* Category-wise aggregation
* Monthly trends
* Recent activity tracking

#  Validation & Error Handling

* Input validation using express-validator
* Centralized error handling
*  HTTP status codes


#  Tech Stack

* Backend: Node.js, Express.js
* Database: MongoDB Mongoose
* Authentication: JWT
* Validation: express-validator



# Project Structure


src/
    config/
    controllers/
    services/
    models/
    routes/
    middlewares/
    validations/
    utils/
    constants/
    app.js




#  Setup Instructions

 1. Clone Repository


    git clone <your-repo-link>
    cd finance-backend


 2. Install Dependencies


    npm install


 3. Configure Environment Variables

        Create a .env file:

        PORT=5000
        MONGO_URI=your_mongodb_connection_string
        JWT_SECRET=your_secret_key


# 4. Run Server


npm run dev


Server will start at:


http://localhost:5000



#  API Endpoints

 Auth

* POST /api/auth/register
* POST /api/auth/login

# Users (Admin only)

* GET /api/users
* PATCH /api/users/:id/role
* PATCH /api/users/:id/status

#  Records

*  POST /api/records (Admin)
*  GET /api/records (Admin, Analyst)
*  PUT /api/records/:id (Admin)
*  DELETE /api/records/:id (Admin)

#  Dashboard

*  GET /api/dashboard/summary
*  GET /api/dashboard/category
*  GET /api/dashboard/trends
*  GET /api/dashboard/recent
  | 


# Validation & Error Handling

* Input validation using express-validator
* Standardized error responses
* Handles invalid input and missing data gracefully



# Additional Enhancements

* Pagination support
* Search functionality
* Soft delete implementation
* Clean architecture 



# Conclusion

This project demonstrates a well-structured backend system with proper authentication, authorization, data handling, and analytics. It focuses on clean code practices and real-world backend design principles.



#  Submission

* GitHub Repository: https://github.com/Shrivarshasridhar/finance-backend.git
* API tested using Postman



#  Author

Shrivarsha S
