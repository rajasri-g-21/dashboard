# Nimbus REST API Documentation

This document describes the REST API endpoints provided by the backend server for the Cloud File Storage System.

* **Base URL**: `http://localhost:5000`
* **Default Request Format**: `application/json`
* **Default Response Format**: `application/json`

---

## Authentication Endpoints `/api/auth`

### 1. Register User
Creates a new user account, encrypts their password, and logs them in.

* **Endpoint**: `/api/auth/register`
* **Method**: `POST`
* **Request Body**:
  ```json
  {
    "name": "Jane Doe",
    "email": "jane@example.com",
    "password": "password123"
  }
  ```
* **Success Response (201 Created)**:
  ```json
  {
    "success": true,
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "_id": "603f7d1d2b7e1933ec96d010",
      "name": "Jane Doe",
      "email": "jane@example.com"
    }
  }
  ```
* **Error Response (400 Bad Request)**:
  ```json
  {
    "success": false,
    "message": "User already exists with this email"
  }
  ```

---

### 2. Login User
Verifies email and password credentials. Returns a JWT access token.

* **Endpoint**: `/api/auth/login`
* **Method**: `POST`
* **Request Body**:
  ```json
  {
    "email": "jane@example.com",
    "password": "password123"
  }
  ```
* **Success Response (200 OK)**:
  ```json
  {
    "success": true,
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "_id": "603f7d1d2b7e1933ec96d010",
      "name": "Jane Doe",
      "email": "jane@example.com"
    }
  }
  ```

---

### 3. Get User Profile
Retrieves current authenticated user profiles.

* **Endpoint**: `/api/auth/profile`
* **Method**: `GET`
* **Headers**: `Authorization: Bearer <your_jwt_token>`
* **Success Response (200 OK)**:
  ```json
  {
    "success": true,
    "user": {
      "_id": "603f7d1d2b7e1933ec96d010",
      "name": "Jane Doe",
      "email": "jane@example.com",
      "createdAt": "2026-06-26T12:00:00.000Z"
    }
  }
  ```

---

## File Endpoints `/api/files`
* **Note**: All requests require header `Authorization: Bearer <jwt_token>`.

### 1. Upload File
Uploads a single file (Multi-part form) up to 50MB.

* **Endpoint**: `/api/files/upload`
* **Method**: `POST`
* **Headers**: `Content-Type: multipart/form-data`
* **Request Body**: `file` (binary payload)
* **Success Response (201 Created)**:
  ```json
  {
    "success": true,
    "message": "File uploaded successfully",
    "file": {
      "fileName": "Resume.pdf",
      "fileType": "pdf",
      "fileSize": 1245000,
      "s3Url": "https://nimbus.s3.amazonaws.com/uploads/...",
      "s3Key": "603f7d1d2b7e1933ec96d010/1621250100-Resume.pdf",
      "uploadDate": "2026-06-26T12:15:00.000Z",
      "_id": "603f7f8a2b7e1933ec96d012",
      "userId": "603f7d1d2b7e1933ec96d010"
    }
  }
  ```

---

### 2. Fetch User Files
Gets user files with optional parameters. If S3 storage is enabled, this dynamically signs secure object paths.

* **Endpoint**: `/api/files`
* **Method**: `GET`
* **Query Parameters**:
  * `search` (string): Text filter matching names.
  * `category` (string): `all`, `pdf`, `image`, `document`, `zip`, `other`.
  * `sort` (string): `newest`, `oldest`, `name-asc`, `name-desc`, `size-large`, `size-small`.
* **Success Response (200 OK)**:
  ```json
  {
    "success": true,
    "count": 1,
    "files": [
      {
        "_id": "603f7f8a2b7e1933ec96d012",
        "fileName": "Resume.pdf",
        "fileType": "pdf",
        "fileSize": 1245000,
        "s3Url": "https://nimbus.s3.amazonaws.com/uploads/...&Signature=...",
        "s3Key": "603f7d1d2b7e1933ec96d010/1621250100-Resume.pdf",
        "uploadDate": "2026-06-26T12:15:00.000Z"
      }
    ]
  }
  ```

---

### 3. Fetch Download/Stream Link
Returns a secure download target link (presigned URL for S3, or relative web path for fallback).

* **Endpoint**: `/api/files/download/:id`
* **Method**: `GET`
* **Success Response (200 OK)**:
  ```json
  {
    "success": true,
    "downloadUrl": "https://nimbus.s3.amazonaws.com/...&Signature=..."
  }
  ```

---

### 4. Rename File
Edits file names in storage mappings.

* **Endpoint**: `/api/files/rename/:id`
* **Method**: `PATCH`
* **Request Body**:
  ```json
  {
    "newName": "Updated_Resume"
  }
  ```
* **Success Response (200 OK)**:
  ```json
  {
    "success": true,
    "message": "File renamed successfully",
    "file": {
      "_id": "603f7f8a2b7e1933ec96d012",
      "fileName": "Updated_Resume.pdf"
    }
  }
  ```

---

### 5. Delete File
Removes file metadata records and deletes the physically stored asset from S3 or local directory.

* **Endpoint**: `/api/files/:id`
* **Method**: `DELETE`
* **Success Response (200 OK)**:
  ```json
  {
    "success": true,
    "message": "File deleted successfully"
  }
  ```

---

### 6. Get Dashboard Stats
Generates aggregate files metrics, category breakdowns, and list summaries.

* **Endpoint**: `/api/files/stats`
* **Method**: `GET`
* **Success Response (200 OK)**:
  ```json
  {
    "success": true,
    "stats": {
      "totalFiles": 12,
      "storageUsed": 10543200,
      "categories": {
        "pdf": { "count": 2, "size": 3400500 },
        "image": { "count": 5, "size": 6002000 },
        "document": { "count": 4, "size": 1000200 },
        "zip": { "count": 1, "size": 140500 },
        "other": { "count": 0, "size": 0 }
      },
      "recentUploads": [
        {
          "_id": "603f7f8a2b7e1933ec96d012",
          "fileName": "Updated_Resume.pdf",
          "fileType": "pdf",
          "fileSize": 1245000,
          "uploadDate": "2026-06-26T12:15:00.000Z"
        }
      ]
    }
  }
  ```
