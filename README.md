<div align="center">
  
  # 🛍️ MiniShop E-Commerce Platform

  <p align="center">
    A full-stack, feature-rich Mini E-commerce web application built with a modern tech stack.
    <br />
    <a href="#features"><strong>Explore the docs »</strong></a>
    <br />
    <br />
    <a href="https://github.com/MahdyMohammedFathy/MiniShop/issues">Report Bug</a>
    ·
    <a href="https://github.com/MahdyMohammedFathy/MiniShop/issues">Request Feature</a>
  </p>
</div>

<!-- BADGES -->
<div align="center">
  <img src="https://img.shields.io/badge/Angular-DD0031?style=for-the-badge&logo=angular&logoColor=white" alt="Angular" />
  <img src="https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express.js-404D59?style=for-the-badge&logo=express&logoColor=white" alt="Express" />
  <img src="https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
</div>

---

## 🌟 Overview

**MiniShop** is a modern e-commerce solution with a responsive frontend built on **Angular 22** and a scalable backend powered by **Node.js, Express, and MongoDB**. Designed with user experience in mind, it features a complete shopping flow—from product browsing to secure checkout, alongside a robust authentication system and admin capabilities.

---

## ✨ Key Features

### 🛒 Shopping Experience
- **Product Catalog:** Browse products seamlessly with beautiful UI components.
- **Cart Management:** Add, remove, and update quantities in the shopping cart in real-time.
- **Secure Checkout:** Streamlined checkout process for completing orders.

### 🔐 Authentication & Security
- **JWT Authentication:** Secure login and registration.
- **OTP Verification:** Email-based OTP verification using Nodemailer for enhanced security.
- **Role-Based Access Control:** Distinct roles for regular users and administrators.
- **Profile Management:** Users can manage their personal information.

### 🛠️ Admin Capabilities
- **Product Management:** Add, edit, or remove products from the catalog.
- **Order Tracking:** View and manage user orders.
- **User Management:** Oversee registered users on the platform.

---

## 💻 Tech Stack

### Frontend (Client-Side)
- **Framework:** Angular v22
- **Language:** TypeScript
- **State Management:** RxJS
- **Styling:** Custom CSS (Modern, Responsive Design)

### Backend (Server-Side)
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB (with Mongoose ODM)
- **Authentication:** JSON Web Tokens (JWT) & bcrypt for password hashing
- **Mailing Service:** Nodemailer

---

## 🚀 Getting Started

Follow these instructions to set up the project locally on your machine.

### Prerequisites

Ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v18+)
- [Angular CLI](https://angular.io/cli) (`npm install -g @angular/cli`)
- [MongoDB](https://www.mongodb.com/) (Local instance or Atlas URI)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/MahdyMohammedFathy/MiniShop.git
   cd MiniShop
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   ```
   Create a `.env` file in the `backend` directory based on your environment variables (DB connection, JWT secret, Email credentials).
   
   *Seed the database (Optional):*
   ```bash
   node seed.js
   ```

   *Start the backend server:*
   ```bash
   npm run dev
   ```

3. **Frontend Setup**
   ```bash
   cd ../frontend
   npm install
   ```
   
   *Start the Angular development server:*
   ```bash
   npm start
   ```

4. **Open the app**
   Navigate to `http://localhost:4200` in your browser.

---

## 📂 Project Structure

```text
MiniShop/
├── backend/                  # Express server & APIs
│   ├── src/
│   │   ├── controllers/      # Route handlers
│   │   ├── models/           # Mongoose schemas
│   │   ├── routes/           # API route definitions
│   │   └── utils/            # Helper functions
│   ├── .env                  # Environment configurations
│   ├── seed.js               # Database seeding script
│   └── server.js             # Entry point
│
└── frontend/                 # Angular application
    ├── src/
    │   ├── app/
    │   │   ├── components/   # UI Components (Cart, Login, Profile, etc.)
    │   │   ├── guards/       # Route guards (Auth, Admin)
    │   │   └── services/     # API services
    │   ├── styles.css        # Global styles
    │   └── main.ts           # Angular entry point
    └── angular.json          # Angular CLI configuration
```

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!  
Feel free to check the [issues page](https://github.com/MahdyMohammedFathy/MiniShop/issues).

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

Distributed under the **ISC License**. See `package.json` for more information.

---
<p align="center">
  <i>Designed and developed by Mahdy Mohammed Fathy.</i>
</p>
