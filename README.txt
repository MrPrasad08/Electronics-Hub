# ⚡ ElectroHub – Electronics Management System

### A Modern Full-Stack Web Application

ElectroHub is a full-stack web application designed to manage electronics, brands, and product categories through a modern, responsive admin dashboard. It provides an intuitive interface for managing records with seamless frontend and backend integration.

## 🚀 Key Features

- **Admin Login** – Login interface for administrator access.
- **Interactive Dashboard** – Overview of electronics, brands, and categories.
- **Electronics Management** – Add, view, update, delete, and search electronics.
- **Brand Management** – Manage brands and associate them with electronics.
- **Category Management** – Organize categories and link them with relevant brands and electronics.
- **REST API Integration** – Seamless communication between frontend and backend.
- **Responsive UI** – Modern dashboard design with responsive layouts and smooth styling.

## 🛠️ Tech Stack

| Frontend | Backend | Database |
|---|---|---|
| React.js | Java | MySQL |
| HTML5 | Spring Boot | |
| CSS3 | Spring Data JPA | |
| JavaScript | REST APIs | |
| Axios | Maven | |

## 📂 Project Structure

```text
ElectroHub/
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── api.js
│   │   └── style.css
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── src/main/java/
│   ├── src/main/resources/
│   └── pom.xml
│
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/ElectroHub-FullStack.git
cd ElectroHub-FullStack
```

### 2. Database Configuration

Create a MySQL database:

```sql
CREATE DATABASE springboot;
```

Configure your MySQL username and password in:

`backend/src/main/resources/application.properties`

The project uses the `DB_PASSWORD` environment variable for the database password.

### 3. Run Backend – Spring Boot

Open the backend folder:

```bash
cd backend
```

For Windows:

```bash
.\mvnw.cmd spring-boot:run
```

Backend URL:

`http://localhost:9988`

### 4. Run Frontend – React

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL:

`http://localhost:5173`

## 🔐 Demo Login

| Field | Credentials |
|---|---|
| Email | admin@electrohub.com |
| Password | Admin@123 |

**Note:** The current login is a frontend demonstration flow, not production-grade backend authentication.

## 📌 Main Modules

1. Admin Login
2. Dashboard
3. Electronics Management
4. Brand Management
5. Category Management

## 🔮 Future Enhancements

- Spring Security authentication and role-based authorization.
- Advanced search, filtering, and pagination.
- Form validation and exception handling.
- Cloud deployment and performance improvements.

## 👨‍💻 Developed By

**Durga Prasad**

Full Stack Java Developer | React.js | Spring Boot | MySQL

---

⭐ If you find this project useful, consider giving it a star!
