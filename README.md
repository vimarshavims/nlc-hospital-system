# NLC Hospital Management System

**A modern, serverless web application for managing patient records and appointments.**

![Project Status](https://img.shields.io/badge/Status-Complete-brightgreen)
![Tech Stack](https://img.shields.io/badge/Stack-HTML%20%7C%20CSS%20%7C%20Firebase-orange)

## 📋 Overview
This project is a comprehensive Hospital Management System designed to streamline patient registration and data retrieval. Built with a **Serverless Architecture** using **Google Firebase**, it ensures real-time data synchronization, secure authentication, and a responsive user interface.

## 🚀 Key Features
*   **Secure Authentication**:
    *   Role-based login system using **Firebase Authentication**.
    *   Secure account creation and session management.
*   **Patient Registration**:
    *   User-friendly forms to capture patient details (Name, DOB, Contact, Gender, etc.).
    *   Data validation (e.g., 10-digit phone number check).
*   **Real-time Data Management**:
    *   **Cloud Firestore** (NoSQL Database) integration for instant data storage and retrieval.
    *   **Live Search**: Filter patient records by Name or ID instantly as you type.
*   **Responsive Design**:
    *   Modern UI fully optimized for Desktop, Tablet, and Mobile devices.
    *   Dark-themed aesthetics for reduced eye strain and professional look.

## 🛠️ Technology Stack
*   **Frontend**: HTML5, CSS3, JavaScript (ES6)
*   **Backend**: Firebase (Serverless)
*   **Database**: Google Cloud Firestore (NoSQL)
*   **Auth**: Firebase Authentication (Email/Password)

## 📂 Project Structure
*   `index.html` - Landing page with navigation and quick links.
*   `form.html` - Patient registration interface.
*   `filter.html` - Searchable database view of all patient records.
*   `login.html` / `new_acc.html` - Authentication pages.
*   `firebase-init.js` - Global Firebase configuration and initialization.

## ⚡ How to Run
This project uses **Firebase Compat SDKs**, allowing it to run without a local server environment (Node.js is not required to run the frontend).

1.  **Clone the Repository**:
    ```bash
    git clone https://github.com/vimarshavims/nlc-hospital-system.git
    ```
2.  **Open the Application**:
    *   Navigate to the project folder.
    *   Double-click `index.html` to launch it in your browser.

## 🛡️ Database Architecture
The database is structured using a **Collection-Document** model:
*   **Collection**: `appointments`
*   **Fields**: `patientId`, `firstName`, `dob`, `bloodGroup`, `contactNumber`, `gender`, `address`.

---
*Developed by Vimarsha*
