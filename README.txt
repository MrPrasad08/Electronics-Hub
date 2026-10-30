ELECTROHUB — ELECTRONICS STORE MANAGEMENT SYSTEM
================================================

INCLUDED
- frontend/: React + Vite admin website with login, dashboard and CRUD pages.
- backend/: Spring Boot project based on your uploaded code, cleaned of Eclipse bin/target output, with API fixes.
- MySQL database: existing database name `springboot`.

REQUIREMENTS
Java 17+ (check pom.xml), Maven, MySQL Server, Node.js 20+ and npm.

1) DATABASE
Run in MySQL:
    CREATE DATABASE springboot;

Set your MySQL password as an environment variable (the project deliberately does not contain your original DB password).

Windows PowerShell:
    $env:DB_PASSWORD="your_mysql_password"
    cd backend
    .\mvnw.cmd spring-boot:run

Or import the `backend` folder into Eclipse as an Existing Maven Project. Set DB_PASSWORD in Run Configurations > Environment and run `ElectronicCategoriesApplication.java`.
JPA uses ddl-auto=update to create/update tables.

2) FRONTEND
Open another terminal:
    cd frontend
    npm install
    npm run dev
Then visit http://localhost:5173

3) DEMO LOGIN
Email: admin@electrohub.com
Password: Admin@123

SECURITY NOTE
This login is a front-end demo gate using localStorage, NOT production authentication. For a real deployment, implement Spring Security with BCrypt and JWT/server sessions, role authorization, HTTPS and secure credential storage. Never use demo credentials for a real business.

PORTS
React: http://localhost:5173
Spring Boot: http://localhost:9988
MySQL: localhost:3306
Database: springboot

API ROUTES
Electronics:
GET    /electronic/getAll
POST   /electronic/saveEle
GET    /electronic/get/id/{id}
PUT    /electronic/update/id/{id}
DELETE /electronic/delete/id/{id}

Brands:
GET    /elecBrands/getAll
POST   /elecBrands/saveEB
GET    /elecBrands/getEB/id/{id}
PUT    /elecBrands/updateEB/id/{id}
DELETE /elecBrands/delete/id/{id}

Categories:
GET    /categories/getAll
POST   /categories/saveCate
GET    /categories/get/id/{id}
PUT    /categories/update/id/{id}
DELETE /categories/delete/id/{id}

CREATE RECORDS IN THIS ORDER
1. Create an Electronic.
2. Create a Brand and supply its electronic ID.
3. Create a Model/Category and supply its brand ID and electronic ID.

Brand JSON:
{
  "brandName": "Samsung",
  "quantity": 10,
  "electronics": { "elcId": 1 }
}

Category JSON:
{
  "model": "Galaxy S Series",
  "elcBrand": { "bId": 1 },
  "elc": { "elcId": 1 }
}

TROUBLESHOOTING
- If your DB name differs, edit spring.datasource.url in backend/src/main/resources/application.properties.
- If your backend URL differs, create frontend/.env with VITE_API_URL=http://localhost:9988.
- If a delete fails, the record may be referenced by another table. Delete dependent records first.
- The dashboard reads live counts from the Spring Boot APIs.
