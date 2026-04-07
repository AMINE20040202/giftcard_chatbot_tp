# giftcard_chatbot_tp
# 🎁 Gift Card Chatbot System

## 📌 Project Overview

This project is a **Gift Card Management and Customer Support Chatbot** built for an e-commerce platform.
It allows users to **register, log in, validate gift cards**, and access support through a chatbot that answers frequently asked questions (FAQs) or uses AI for advanced responses.

The system ensures that only users with **valid gift cards** can access customer support features.

---

## 🚀 Features

* 🔐 User Authentication (Register & Login)
* 🔑 Password Hashing using bcrypt
* 🎟️ Gift Card Validation System
* ✅ User Validation after redeeming a gift card
* 💬 Chatbot with FAQ support
* 🤖 AI Integration (OpenRouter API)
* 📁 JSON-based database (no external DB required)
* 🛡️ JWT-based route protection

---

## 🏗️ Project Structure

```
giftcard-chatbot/
│── src/
│   ├── server.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── giftcard.js
│   │   ├── chat.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   ├── utils/
│   │   ├── data.js
│   │   ├── hash.js
│── data/
│   ├── users.json
│   ├── giftcards.json
│   ├── faqs.json
│── .env
│── package.json
```
NOTICE : the frontend only one page so that we ignore in the project structure that the TP based only on the backend section .
---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/giftcard_chatbot_tp.git
cd giftcard_chatbot_tp
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Create `.env` file

```env
JWT_SECRET=your_secret_key
OPENROUTER_API_KEY=your_api_key
```

### 4️⃣ Run the server

```bash
npm run dev
```

Server runs on:

```
http://localhost:3000
```

---

## 🔌 API Endpoints

### 🔐 Auth Routes

* `POST /auth/register` → Register new user
* `POST /auth/login` → Login and get JWT token

### 🎟️ Gift Card

* `POST /giftcard/validate` → Validate gift card

### 💬 Chatbot

* `POST /chat` → Ask questions (requires valid gift card)

---

## 🧠 How It Works

1. User registers and logs in
2. Receives JWT token
3. User validates a gift card
4. System updates user status (`isValidated = true`)
5. User can now access chatbot support
6. Chatbot:

   * First checks FAQs
   * If no match → uses AI (OpenRouter)

---

## 🔒 Security

* Passwords are hashed using **bcrypt**
* Authentication handled using **JWT**
* Sensitive data stored in `.env` (not pushed to GitHub)
* Chatbot **never reveals gift card codes**

---

## 📊 Data Storage

This project uses **JSON files as a lightweight database**:

* `users.json` → stores users and validation status
* `giftcards.json` → stores gift cards
* `faqs.json` → stores predefined questions

---

## ⚠️ Notes

* `.env` file is ignored using `.gitignore`
* Do not expose API keys publicly
* This project is for **educational/demo purposes**

---

## 👨‍💻 Author

* Name: *Your Name*
* Project: Gift Card Chatbot System
* Year: 2026

---

## ✅ Future Improvements

* Use MongoDB or SQL database
* Add frontend UI (React)
* Improve chatbot NLP accuracy
* Add admin dashboard for managing gift cards
* Implement real-time chat (WebSockets)

---

## 🎉 Conclusion

This project demonstrates how to build a **secure, modular backend system** with authentication, validation logic, and AI-powered support using modern JavaScript tools.
