# Project Name: NLC Hospital Management System

## Technical Stack
- **Frontend**: HTML5, CSS3 (Custom Design), JavaScript (ES6 Modules)
- **Backend (Serverless)**: Google Firebase
- **Database**: Cloud Firestore (NoSQL)
- **Authentication**: Firebase Auth

## About the Database (For your Resume/Interview)

This project uses **Google Cloud Firestore**, a flexible, scalable **NoSQL cloud database**.

### How it works:
Unlike traditional SQL databases (tables, rows, columns), Firestore stores data in **Documents** organized into **Collections**.
- **Collection**: Think of this as a "Folder" or "Table". We have one main collection called `appointments`.
- **Document**: Think of this as a "File" or "Row". Each patient registration creates a new unique document inside the `appointments` collection.
- **Data Structure**: Inside each document, data is stored as Key-Value pairs (like JSON).

### Schema (Data Structure)
The `appointments` collection contains documents with the following fields:
- `patientId` (String): Unique ID assigned to the patient.
- `firstName` (String): Name of the patient.
- `dob` (String): Date of birth.
- `bloodGroup` (String): e.g., "O+", "A+".
- `contactNumber` (String): 10-digit phone number.
- `gender` (String): "Male", "Female", or "Other".
- `address` (String): Residential address.
- `createdAt` (Timestamp): When the created record was created.

### Why this choice?
1.  **Serverless Architecture**: Eliminates the need to manage a physical server or Node.js process 24/7.
2.  **Real-time Capabilities**: Firestore allows for real-time data syncing (useful for future features like live doctor availability).
3.  **Scalability**: Automatically scales with traffic without manual intervention.
4.  **Security**: Integrated with Firebase Authentication to secure data access via Security Rules.
