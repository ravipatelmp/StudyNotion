# 🚀 StudyNotion

A full-stack web application built using the MERN stack that allows users to explore courses, manage profiles, and interact with a modern learning platform.

---

## 📌 Features

* 🔐 User Authentication (Signup, Login, OTP Verification)
* 👤 Profile Management
* 🧭 Dashboard for Users
* 🔄 Password Reset Functionality
* 🌐 Responsive UI

---

## 🛠️ Tech Stack

### Frontend

* React.js
* Tailwind CSS
* Redux Toolkit
* React Router

### Backend

* Node.js
* Express.js

### Database

* MongoDB (Mongoose)

### Other Tools

* Cloudinary (for image upload)
* JWT (Authentication)
* Nodemon

---

## 📂 Folder Structure

```
/client     -> Frontend (React)
/server     -> Backend (Node + Express)
```

---

## ⚙️ Environment Variables

Create a `.env` file in the server folder and add:

```
PORT=4000
MONGODB_URL=your_mongodb_connection
JWT_SECRET=your_secret_key

CLOUDINARY_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

MAIL_HOST=
MAIL_USER=
MAIL_PASS=
```

---

## 🚀 Installation & Setup

### 1️⃣ Clone the repository

```
git clone https://github.com/your-username/your-repo-name.git
```

### 2️⃣ Install dependencies

Frontend:

```
cd client
npm install
```

Backend:

```
cd server
npm install
```

---

### 3️⃣ Run the project

Start backend:

```
cd server
npm run dev
```

Start frontend:

```
cd client
npm run dev
```

---

## 🌐 API Endpoints (Example)

* `/api/v1/auth/signup`
* `/api/v1/auth/login`
* `/api/v1/auth/sendotp`
* `/api/v1/profile/update`

---

## 📸 Screenshots

(Add screenshots of your project here)

---

## 🤝 Contributing

Contributions are welcome! Feel free to fork this repo and submit a pull request.

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

Ravi Patel

---

## ⭐ Support

If you like this project, give it a ⭐ on GitHub!
