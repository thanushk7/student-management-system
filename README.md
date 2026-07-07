# 🎓 Student Management System

A full-stack **Student Management System** developed using **Python (Flask)**, **MySQL**, **HTML**, **CSS**, and **JavaScript**. This application allows users to manage student records efficiently through a clean and responsive web interface. It demonstrates CRUD (Create, Read, Update, Delete) operations and RESTful API integration between the frontend and backend.

---

# 📖 Project Overview

The Student Management System is designed to simplify student record management. Users can add new students, view all student records, update existing information, and delete records when needed. The frontend communicates with the Flask backend using the Fetch API, while MySQL stores all student information securely.

This project showcases practical full-stack development skills, including frontend design, backend API development, database integration, and version control using Git and GitHub.

---

# ✨ Features

* Add new student records
* View all students in a dynamic table
* Update existing student details
* Delete student records with confirmation
* Responsive and user-friendly interface
* Real-time data updates using the Fetch API
* RESTful API implementation
* MySQL database integration

---

# 🛠️ Technologies Used

## Frontend

* HTML5
* CSS3
* JavaScript (ES6)
* Fetch API

## Backend

* Python
* Flask

## Database

* MySQL

## Development Tools

* Visual Studio Code
* Git
* GitHub

---

# 📂 Project Structure

```text
student-management-system/
│
├── app.py                 # Flask application
├── db.py                  # MySQL database connection
├── requirements.txt
├── README.md
│
├── static/
│   ├── style.css          # Styling
│   └── script.js          # Frontend JavaScript
│
├── templates/
│   └── index.html         # Main user interface
│
└── database/
    └── student.sql        # MySQL database script (optional)
```

---

# ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/thanushk7/student-management-system.git
```

### 2. Navigate to the project folder

```bash
cd student-management-system
```

### 3. Create a virtual environment

```bash
python -m venv venv
```

### 4. Activate the virtual environment

**Windows**

```bash
venv\Scripts\activate
```

### 5. Install the required packages

```bash
pip install flask mysql-connector-python
```

Or, if available:

```bash
pip install -r requirements.txt
```

### 6. Configure the MySQL database

Update your database connection details in `db.py`:

* Host
* Username
* Password
* Database Name

### 7. Create the database

```sql
CREATE DATABASE student_management;
```

Create the `students` table:

```sql
CREATE TABLE students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    age INT,
    department VARCHAR(100),
    email VARCHAR(100)
);
```

### 8. Run the application

```bash
python app.py
```

### 9. Open in your browser

```
http://127.0.0.1:5000/
```

---

# 🗄️ Database Schema

| Column     | Data Type                         |
| ---------- | --------------------------------- |
| id         | INT (Primary Key, Auto Increment) |
| name       | VARCHAR(100)                      |
| age        | INT                               |
| department | VARCHAR(100)                      |
| email      | VARCHAR(100)                      |

---

# 🔄 CRUD Operations

### Create

* Add new student information to the database.

### Read

* Display all student records dynamically.

### Update

* Edit and save existing student information.

### Delete

* Remove student records with a confirmation message.

---

# 🌐 REST API Endpoints

| Method | Endpoint         | Description           |
| ------ | ---------------- | --------------------- |
| GET    | `/students`      | Retrieve all students |
| POST   | `/students`      | Add a new student     |
| PUT    | `/students/<id>` | Update a student      |
| DELETE | `/students/<id>` | Delete a student      |

---

# 📚 Skills Demonstrated

* Full-Stack Web Development
* Python Programming
* Flask Framework
* RESTful API Development
* CRUD Operations
* MySQL Database Integration
* JavaScript Fetch API
* HTML & CSS
* Responsive UI Design
* Git & GitHub Version Control

---

# 🚀 Future Enhancements

* User authentication (Login/Register)
* Search students
* Filter by department
* Pagination
* Student profile photos
* Export data to Excel or PDF
* Dashboard with charts and analytics
* Email notifications

---

# 👨‍💻 Author

**Thanush**

Aspiring Python Full Stack Developer and Data Analyst

### Skills

* Python
* Flask
* MySQL
* SQL
* HTML5
* CSS3
* JavaScript
* Git
* GitHub
* Power BI
* Excel

---

# 📄 License

This project is created for educational purposes and to showcase full-stack web development skills as part of my professional portfolio.
