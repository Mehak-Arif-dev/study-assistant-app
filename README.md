# Study Assistant App

A modern **React + Firebase** study assistant application with secure authentication, Firestore lesson management, and a polished UI theme.  
Developed by **Mehak** — All Rights Reserved.

---

## 🚀 Features
- 🔐 **Authentication**: Signup/Login with Firebase Auth (Name, Email, Password).
- 📚 **Lesson Management**: Firestore integration for storing and retrieving lessons.
- 🎨 **Custom Theme**: Slate Gray + Teal palette for recruiter‑ready polish.
- 🖥️ **Responsive UI**: Built using Material‑UI (MUI) for modern design.
- 👩‍💻 **Personal Branding**: Footer credit line — *Developed by Mehak — All Rights Reserved*.

---

## 🛠️ Tech Stack
- **Frontend**: React, Material‑UI (MUI)
- **Backend**: Firebase (Auth + Firestore)
- **Language**: JavaScript / TypeScript
- **Version Control**: Git & GitHub

---

## 📂 Project Structure

/src
├── App.js
├── AuthForm.js
├── QuestionForm.js
├── firebase.js
└── ...


---

## ⚙️ Setup Instructions

1. Clone the repository:
   ```bash
   git clone https://github.com/Mehak/study-assistant.git
   cd study-assistant

Install dependencies:
npm install

Add Firebase config in firebase.js:
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

Run the app:
npm start

## 📸 Screenshots
 ### Signup & Login Page ![Signup & Login Screenshot](screenshots/signuplogin.png) ### Home Page ![Home Screenshot](screenshots/home.png)

🔒 Security Notes
Environment variables (.env) are ignored via .gitignore.

Sensitive Firebase keys must never be committed.

Always use .env.local for private configs.

👩‍💻 Author
Mehak  
Fullstack Developer | React • Firebase • UI/UX

📜 License
© Developed by Mehak — All Rights Reserved