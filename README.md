# Nimbus - Cloud File Storage System

Nimbus is a modern, responsive, and secure cloud file storage application built using the MERN stack (MongoDB, Express, React, Node.js) and AWS S3 storage. 

Designed with rich glassmorphism aesthetics and dark mode capabilities, Nimbus provides users with a digital dashboard to upload, organize, search, rename, download, and delete files of any size (up to 50MB) with absolute convenience.

---

## Key Features

1. **Secure Authentication**: Register and login pages featuring password encryption (bcryptjs) and cookie/local storage JSON Web Token (JWT) persistence.
2. **AWS S3 Integration**: Integrates directly with S3 buckets using AWS SDK v3. It generates secure, time-limited presigned GET URLs valid for 1 hour for secure asset downloading.
3. **Local Storage Fallback**: If AWS S3 credentials are not configured in `.env`, the system automatically shifts uploads to the local disk storage (`server/uploads/`) and serves static files gracefully. Perfect for offline development!
4. **Interactive Dashboard**: View real-time storage utilization meters, counts of files in specific folders, recent uploads timelines, and a drag-and-drop file uploader.
5. **Robust File Management**: Search files in real-time by keyword, filter catalog content by categories (PDFs, Images, Documents, Zips, Others), sort by date or size, rename files dynamically, and delete items securely.
6. **Adaptive Design**: Responsive UI featuring sidebars and drop-downs, equipped with a persisting Light/Dark mode switcher.

---

## Project Structure

```
cloud-file-storage/
├── client/                     # Frontend Vite + React SPA
│   ├── src/
│   │   ├── components/         # Navbar, Sidebar, StatsCard, FileCard, DragDropUpload, ThemeToggle
│   │   ├── context/            # AuthContext, FileContext (state providers)
│   │   ├── pages/              # Login, Register, Dashboard, FilesPage
│   │   ├── utils/              # formatters.js (Bytes, Date formatting)
│   │   ├── App.jsx             # Router definition
│   │   ├── index.css           # Tailwind + Custom themes
│   │   └── main.jsx            # Core mounting point
│   ├── vite.config.js          # Port 3000 config + API gateway proxy setup
│   └── tailwind.config.js      # Dark/Light custom colors configuration
└── server/                     # Backend Express server REST API
    ├── config/                 # db.js (MongoDB), s3.js (AWS Storage engine)
    ├── controllers/            # Auth controller, File controller (business logic)
    ├── middleware/             # Auth JWT guard, Multer file buffer processor
    ├── models/                 # User.js, File.js Mongoose models
    ├── routes/                 # Express route entry routers
    ├── seed.js                 # Sample data generator script
    └── server.js               # Express application entry server
```

---

## Getting Started

### Prerequisites
* **Node.js** (v18.0.0 or higher recommended)
* **MongoDB** (local community server running on port 27017 or a MongoDB Atlas connection URI)
* **AWS Account & S3 Bucket** (optional; local storage fallback active by default)

---

### Step-by-Step Installation

#### 1. Clone or Move to the Directory
Ensure you set the active workspace inside your editor to the project folder:
```bash
C:\Users\rajas\.gemini\antigravity\scratch\cloud-file-storage
```

#### 2. Configure Backend Server
Navigate into the server folder:
```bash
cd server
```
Install dependencies:
```bash
npm install
```
Configure environment variables. Copy the `.env.example` into a new `.env` file:
```bash
cp .env.example .env
```
Open `.env` and fill out MongoDB configurations. If you have S3 credentials, fill them in. If left empty, local filesystem upload will activate.

* **Optional S3 Setup Details**:
  Create an AWS S3 bucket. Ensure the IAM user has `s3:PutObject`, `s3:GetObject`, and `s3:DeleteObject` permissions for the bucket. Add bucket keys to your `.env` file.

#### 3. Seed Database (Optional)
To insert a sample user and demo files for immediate testing, run:
```bash
npm run seed
```
This creates a demo account:
* **Email**: `jane@example.com`
* **Password**: `password123`

#### 4. Run Backend Server
Start backend Express server in development hot-reload mode:
```bash
npm run dev
```
The server will boot on `http://localhost:5000`.

---

#### 5. Configure Frontend Client
In a new terminal window, navigate into the client folder:
```bash
cd client
```
Install frontend dependencies:
```bash
npm install
```
Start Vite development server:
```bash
npm run dev
```
The client dashboard will open automatically or run on `http://localhost:3000`.

---

## Production Deployment Guide

### Backend Server Deployment
1. Set `NODE_ENV=production` inside your `.env` settings.
2. Setup CORS origins to accept only production client domain.
3. Deploy to Heroku, AWS Elastic Beanstalk, Render, or DigitalOcean App Platform.
4. Supply database and AWS credentials as environment variables on your hosting provider platform.

### Frontend Client Deployment
1. Build the production assets optimized for hosting:
   ```bash
   npm run build
   ```
2. This creates static assets in the `dist` folder.
3. Deploy the `dist` folder to Netlify, Vercel, AWS S3 + CloudFront, or Firebase Hosting.
4. Ensure the React Router falls back to `index.html` (SPA routing configuration).
