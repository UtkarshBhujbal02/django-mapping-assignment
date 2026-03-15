# Django Vendor–Product–Course–Certification Mapping APIs

## Overview

This project implements a **Django REST Framework backend** for managing a hierarchical mapping system:

**Vendor → Product → Course → Certification**

Each entity has its own CRUD APIs and mapping relationships with validation rules such as **primary mapping constraints**.

The repository also contains a **React frontend** (Vite) that can consume these APIs.

---

# Project Structure

```
django-mapping-assignment/
│
├── backend/
│   ├── certification/
│   ├── config/
│   ├── course/
│   ├── course_certification_mapping/
│   ├── product/
│   ├── product_course_mapping/
│   ├── vendor/
│   ├── vendor_product_mapping/
│   │
│   ├── manage.py
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── Django Mapping APIs.postman_collection.json
├── README.md
└── .gitignore
```

---

# Tech Stack

Backend

* Python
* Django
* Django REST Framework
* SQLite

Frontend

* React
* Vite
* JavaScript

Tools

* Postman
* Git
* Virtual Environment (venv)

---

# Backend Setup

## 1 Install Python Dependencies

Navigate to backend folder:

```
cd backend
```

Create virtual environment:

```
python -m venv venv
```

Activate environment

Windows:

```
venv\Scripts\activate
```

Install dependencies:

```
pip install -r requirements.txt
```

---

# 2 Database Migration

Run migrations to create database tables:

```
python manage.py migrate
```

---

# 3 Seed Sample Data

Populate database with sample Vendors, Products, Courses, Certifications and mappings:

```
python manage.py seed_data
```

This command automatically creates:

* 5 Vendors
* 5 Products
* 5 Courses
* 5 Certifications
* Vendor–Product mappings
* Product–Course mappings
* Course–Certification mappings

---

# 4 Run Backend Server

```
python manage.py runserver
```

API Base URL:

```
http://127.0.0.1:8000/api/
```

---

# API Endpoints

## Vendors

```
GET     /api/vendors/
POST    /api/vendors/
GET     /api/vendors/{id}/
PUT     /api/vendors/{id}/
DELETE  /api/vendors/{id}/
```

Example Body

```
{
"name": "Microsoft Learning",
"code": "V001",
"description": "Official Microsoft training partner"
}
```

---

## Products

```
GET     /api/products/
POST    /api/products/
GET     /api/products/{id}/
PUT     /api/products/{id}/
DELETE  /api/products/{id}/
```

---

## Courses

```
GET     /api/courses/
POST    /api/courses/
GET     /api/courses/{id}/
PUT     /api/courses/{id}/
DELETE  /api/courses/{id}/
```

---

## Certifications

```
GET     /api/certifications/
POST    /api/certifications/
GET     /api/certifications/{id}/
PUT     /api/certifications/{id}/
DELETE  /api/certifications/{id}/
```

---

# Mapping APIs

## Vendor Product Mapping

```
POST   /api/vendor-product-mappings/
GET    /api/vendor-product-mappings/
GET    /api/vendor-product-mappings/{id}/
DELETE /api/vendor-product-mappings/{id}/
```

Example

```
{
"vendor": 1,
"product": 1,
"primary_mapping": true
}
```

---

## Product Course Mapping

```
POST   /api/product-course-mappings/
GET    /api/product-course-mappings/
GET    /api/product-course-mappings/{id}/
DELETE /api/product-course-mappings/{id}/
```

Example

```
{
"product": 1,
"course": 1,
"primary_mapping": true
}
```

---

## Course Certification Mapping

```
POST   /api/course-certification-mappings/
GET    /api/course-certification-mappings/
GET    /api/course-certification-mappings/{id}/
DELETE /api/course-certification-mappings/{id}/
```

Example

```
{
"course": 1,
"certification": 1,
"primary_mapping": true
}
```

---

# Filtering Support

APIs support **query parameter filtering**.

Example:

```
/api/vendor-product-mappings/?vendor=1
/api/product-course-mappings/?product=1
/api/course-certification-mappings/?course=1
```

---

# Postman Collection

A ready-to-use Postman collection is included:

```
Django Mapping APIs.postman_collection.json
```

Import it into Postman to test all APIs quickly.

Steps:

1 Open Postman
2 Click **Import**
3 Select the file from project root
4 Run API requests

---

# Frontend Setup (Optional)

Navigate to frontend folder:

```
cd frontend
```

Install dependencies:

```
npm install
```

Run development server:

```
npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

---

# Unit Tests

Run tests using:

```
python manage.py test
```

---

# Important Notes

Ignored files via `.gitignore`:

* venv
* node_modules
* dist
* SQLite database
* Python cache files

These files are excluded to keep the repository clean.

---

# Author

Utkarsh Bhujbal
Utkarshbhujbal02@gmail.com
