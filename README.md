# 🛒 Micro Marketplace App (Web + Backend + Mobile)

A full-stack Micro Marketplace application built with Node.js + Express + MongoDB (Backend), React (Web App), and React Native + Expo (Mobile App).

This project demonstrates authentication, REST APIs, state management, wishlist functionality, and responsive UI across web and mobile platforms.

## 📌 Project Overview

This system allows users to:

- Register and Login (JWT Authentication)
- Browse products with search and pagination
- View product details
- Add/Remove products to Wishlist (Favorites)
- Access protected routes
- Logout securely

### The app is implemented in three parts:

- 🌐 **Web Application** (React)
- 📱 **Mobile Application** (React Native + Expo)
- 🛠 **Backend API** (Node.js + Express + MongoDB)

## 🏗 Architecture

```
Client (Web / Mobile)
        ↓
JWT Authentication
        ↓
REST API (Node.js + Express)
        ↓
MongoDB Database
```

**Authentication flow:**

```
Register/Login → JWT Token → Protected Routes → Products/Wishlist
```
## 🛠 Technologies Used

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT (jsonwebtoken)
- bcryptjs (Password Hashing)
- dotenv

### Web App
- React
- React Router
- Axios
- Context API (Auth State)

### Mobile App
- React Native
- Expo
- Expo Router
- Axios
- Context API

## 📂 Project Structure

```
Micro_Marketplace_App/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── seed.js
│   ├── server.js
│   └── .env
│
├── web/
│   ├── src/
│   │   ├── api/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── components/
│   │   └── App.jsx
│   └── package.json
│
├── mobile/
│   ├── app/
│   ├── context/
│   ├── screens/
│   └── package.json
│
└── README.md
```
## ⚙️ Backend Setup

### 1️⃣ Navigate to Backend

```bash
cd backend
```

### 2️⃣ Install Dependencies

```bash
npm install
```

### 3️⃣ Configure Environment Variables

Create a `.env` file inside `backend/`:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_key
```

### 4️⃣ Run Server

```bash
npm run dev
```

Server runs at: `http://localhost:5000`

### 5️⃣ Seed Database

```bash
npm run seed
```

#### Test Credentials
- **Email:** test1@example.com
- **Password:** 123456
## 🌐 Web App Setup

### 1️⃣ Navigate to Web Folder

```bash
cd web
```

### 2️⃣ Install Dependencies

```bash
npm install
```

### 3️⃣ Start Development Server

```bash
npm run dev
```

Runs at: `http://localhost:5173`
## 📱 Mobile App Setup (Expo)

### 1️⃣ Navigate to Mobile Folder

```bash
cd mobile
```

### 2️⃣ Install Dependencies

```bash
npm install
```

### 3️⃣ Start Expo

```bash
npx expo start
```

**To run on web:**

```bash
npm run web
```

**To run on Android emulator:**

```bash
npm run android
```
## 🧪 How to Test / Demo the Application

Follow the steps below to properly test the full application.

### ✅ Step 1: Start MongoDB

If using local MongoDB:
```
mongod
```
Keep this terminal running.

If MongoDB is installed as a system service, ensure it is running.

### ✅ Step 2: Start Backend Server
```
cd backend
npm install
npm run dev
```
Expected output:
```
Server running on port 5000
MongoDB Connected
```

If testing for the first time, seed the database:
```
npm run seed
```

### ✅ Step 3: Run Web App
```
cd web
npm install
npm run dev
```
Open in browser:
```
http://localhost:5173
```
### ✅ Step 4: Run Mobile App (Expo)
```
cd mobile
npm install
npm run web
```
Or:
```
npm run android
```


⚠️ **Note:** Make sure backend is running before starting the mobile app.

## 🔐 Authentication Features

- JWT-based authentication
- Password hashing with bcrypt
- Protected routes
- Logout functionality
- Token stored in context
- Auto redirect on logout

## 🛒 Product Features

- GET `/products` with:
  - Pagination
  - Search
  - Product detail view
- Seeded 10 products
- Public image URLs

## ❤️ Wishlist Features

- Add to favorites
- Remove from favorites
- Fetch user favorites
- Wishlist screen (Web + Mobile)
- Real-time UI update

## 🧪 Validation & Error Handling

- Email format validation
- Password length validation (>6)
- Registration success message
- Invalid credentials handling
- Loading indicators
- Refresh control (mobile)
- Protected route handling

## 🎨 UI Features

### Web
- Responsive product grid
- Navbar with Wishlist + Logout
- Clean modern card layout
- Pagination controls
- Search bar

### Mobile
- Stack navigation
- Header with Wishlist + Logout
- Pull-to-refresh
- Loading spinner
- Modern card UI
- Heart toggle animation
- Styled login/register forms

## 📡 API Endpoints

### Auth
```
POST   /auth/register
POST   /auth/login
```

### Products
```
GET    /products
GET    /products/:id
POST   /products/:id/favorite
```

### User
```
GET    /users/me
```
## 🚀 Key Highlights

- Full-stack implementation
- Web + Mobile integration
- Shared backend for both clients
- Secure authentication flow
- Clean project structure
- Proper state management
- RESTful API design
- Seed script included

## 🧠 Challenges Faced

- JWT authentication integration across web and mobile
- Handling token persistence
- Synchronizing wishlist state
- Managing navigation in Expo Router
- MongoDB connection and seed data handling
- Improving UI while maintaining performance

## 🚀 Future Improvements

- Deploy backend (Render / Railway)
- Deploy web app (Vercel)
- Add admin dashboard
- Add product image upload
- Add payment integration
- Add dark mode
- Add user profile page

## 👨‍💻 Author

**S V Vishnu Vamsi**

📧 Email: vishnuvamsi04@gmail.com
