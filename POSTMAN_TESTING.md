# Postman API Testing Guide

Use these configurations to test the REST APIs using Postman.

## 1. Authentication

### Signup
- **Method**: `POST`
- **URL**: `http://localhost:5000/api/auth/signup`
- **Body (JSON)**:
```json
{
  "name": "HR Manager",
  "email": "hr@example.com",
  "password": "password123"
}
```
*Note: Copy the `token` from the response for the following requests.*

### Login
- **Method**: `POST`
- **URL**: `http://localhost:5000/api/auth/login`
- **Body (JSON)**:
```json
{
  "email": "hr@example.com",
  "password": "password123"
}
```

---

## 2. Setting Up Authorization Token in Postman
For all subsequent requests, go to the **Authorization** tab in Postman:
1. Type: `Bearer Token`
2. Token: *Paste the JWT token received from Login/Signup*

---

## 3. Employee Management Endpoints

### Get All Employees
- **Method**: `GET`
- **URL**: `http://localhost:5000/api/employees`

### Add New Employee
- **Method**: `POST`
- **URL**: `http://localhost:5000/api/employees`
- **Body (JSON)**:
```json
{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "department": "Engineering",
  "skills": ["React", "Python"],
  "performanceScore": 92,
  "experience": 4
}
```

### Search Employees
- **Method**: `GET`
- **URL**: `http://localhost:5000/api/employees/search?department=Engineering`

### Get Single Employee
- **Method**: `GET`
- **URL**: `http://localhost:5000/api/employees/:id`
*(Replace `:id` with an actual employee MongoDB ObjectId)*

### Update Employee
- **Method**: `PUT`
- **URL**: `http://localhost:5000/api/employees/:id`
- **Body (JSON)**:
```json
{
  "performanceScore": 95
}
```

### Delete Employee
- **Method**: `DELETE`
- **URL**: `http://localhost:5000/api/employees/:id`

---

## 4. AI Recommendation Endpoint

### Generate Analysis
- **Method**: `POST`
- **URL**: `http://localhost:5000/api/ai/recommend`
- **Body (JSON)**:
```json
{
  "employeeId": "insert_employee_id_here"
}
```
*Expected Response: A structured JSON containing `promotionRecommendation`, `trainingSuggestions`, `employeeRanking`, and `feedback`.*
