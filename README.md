<div align="center">

<img src="Frontend/public/favicon.svg" alt="Piclore Logo" width="80" height="80" />

# 📸 Piclore

### Instagram-Style Photo Sharing App

*Share your moments. Follow your people.*

[![Live Demo](https://img.shields.io/badge/Live%20Demo-piclore--hazel.vercel.app-2563EB?style=for-the-badge&logo=vercel)](https://piclore-hazel.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-SahilShaikh--Developer-181717?style=for-the-badge&logo=github)](https://github.com/SahilShaikh-Developer)
[![License](https://img.shields.io/badge/License-MIT-22D3EE?style=for-the-badge)](LICENSE)

</div>

---

## 📖 About

**Piclore** is a full-stack MERN social app for sharing photos — post images with a caption, follow people whose posts you want to see, and like and comment on what shows up in your feed. It's wrapped in a custom **Dark Blue Glassmorphism** design system with a manual light/dark theme toggle.

> *"We don't remember days, we remember moments."* — Cesare Pavese

---

## ✨ Features

- 🔐 **Secure Auth** — Username/email + password login with a JWT stored in an httpOnly cookie
- 🏠 **Smart Feed** — Posts from people you follow, falling back to an Explore feed when you don't follow anyone yet, with cursor-based pagination
- 🖼️ **Create Posts** — Upload an image with an optional caption
- ❤️ **Likes & Comments** — Like posts and discuss them in a comments modal
- 👥 **Follow System** — Follow and unfollow other users
- 🔍 **Search** — Find users by username
- 👤 **Profiles** — View any profile, and edit your own bio and avatar
- 🗑️ **Delete Your Own** — Remove your posts and comments; images are cleaned up from storage too
- 🌙 **Dark / Light Theme** — Manual toggle, no flash on load
- 📱 **Fully Responsive** — Sidebar on desktop, icon rail on tablet, bottom nav on mobile
- 🛡️ **Hardened Backend** — Rate limiting on login, register and uploads, upload size/type limits, and `Cache-Control: no-store` on every API response

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|-----------|---------|
| React 19 + Vite | UI Framework |
| React Router | Navigation |
| Axios | HTTP Client |
| SCSS | Custom "Dark Blue Glassmorphism" design system |

### Backend
| Technology | Purpose |
|-----------|---------|
| Node.js + Express 5 | Server Framework |
| MongoDB + Mongoose | Database |
| JWT + bcryptjs | Authentication |
| Multer | File Upload Handling |
| ImageKit | Image Storage / CDN |
| express-rate-limit | Brute-force & spam protection |

---

## 🚀 Live Demo

🌐 **Frontend:** [https://piclore-hazel.vercel.app](https://piclore-hazel.vercel.app)

🔧 **Backend API:** [https://piclore.onrender.com](https://piclore.onrender.com)

*(both run on free hosting tiers — the first request after some idle time can take 30–50 seconds to wake up)*

---

## ⚙️ Local Setup

### Prerequisites
- Node.js v20+
- MongoDB Atlas account
- ImageKit account

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd piclore
```

### 2. Backend Setup

```bash
cd Backend
npm install
```

Create a `.env` file in `Backend/`:

```env
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
PORT=3000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

Start the backend:
```bash
npm run dev
```

`GET http://localhost:3000/api/health` should return `{ "status": "ok" }` once it's connected to the database.

### 3. Frontend Setup

```bash
cd Frontend
npm install
npm run dev
```

The frontend needs no `.env` file — it proxies `/api` requests straight to the backend in development.

### 4. Open in Browser

```
http://localhost:5173
```

---

## 🎮 How to Use

1. **Register / Login** — Create an account or sign in
2. **Create a Post** — Upload a photo with an optional caption
3. **Follow People** — Find users via Search and follow them
4. **Check Your Feed** — See posts from people you follow, or Explore if you don't follow anyone yet
5. **Like & Comment** — React to posts and join the conversation
6. **Edit Your Profile** — Update your bio and avatar any time

---

## 📁 Project Structure

```
Piclore/
├── Backend/
│   ├── src/
│   │   ├── config/          # Env, database, ImageKit config
│   │   ├── controllers/     # Auth, post, comment, user controllers
│   │   ├── middlewares/     # Auth, upload, rate-limit middlewares
│   │   ├── models/          # User, Post, Comment, Like, Follow models
│   │   ├── routes/          # API routes
│   │   └── services/        # ImageKit file service
│   ├── server.js
│   └── package.json
│
└── Frontend/
    ├── src/
    │   ├── design-system/    # Tokens, primitives, brand, theme
    │   ├── features/
    │   │   ├── auth/         # Login, Register, auth layout
    │   │   ├── shell/        # App shell, navigation
    │   │   ├── post/         # Feed, post card, create post, comments
    │   │   ├── profile/      # Profile, edit profile
    │   │   └── search/       # User search
    │   └── app.routes.jsx
    ├── index.html
    └── package.json
```

---

## 🔌 API Endpoints

### Auth Routes
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Log in |
| POST | `/api/auth/logout` | Log out |
| GET | `/api/auth/get-me` | Get the current session's user |

### Post Routes
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/posts` | Create a post |
| GET | `/api/posts/feed` | Get the feed (`?mode=following\|explore&cursor=`) |
| GET | `/api/posts/details/:postId` | Get one post's details |
| DELETE | `/api/posts/:postId` | Delete your own post |
| POST | `/api/posts/like/:postId` | Like a post |
| DELETE | `/api/posts/like/:postId` | Unlike a post |
| GET | `/api/posts/:postId/comments` | List a post's comments |
| POST | `/api/posts/:postId/comments` | Add a comment |
| DELETE | `/api/posts/:postId/comments/:commentId` | Delete a comment |

### User Routes
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users/:username` | Get a profile |
| PATCH | `/api/users/me` | Update your bio / avatar |
| POST | `/api/users/follow/:username` | Follow a user |
| DELETE | `/api/users/follow/:username` | Unfollow a user |
| GET | `/api/users/search` | Search users (`?q=`) |

---

## 🌐 Deployment

| Service | Platform |
|---------|----------|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |
| Storage / CDN | ImageKit |

The frontend's `vercel.json` rewrites `/api/*` to the Render backend, so the browser only ever talks to one origin and the session cookie stays first-party.

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 👨‍💻 Developer

**Sahil Shaikh**

[![GitHub](https://img.shields.io/badge/GitHub-SahilShaikh--Developer-181717?style=flat&logo=github)](https://github.com/SahilShaikh-Developer)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-sahilshaikh--cs-0A66C2?style=flat&logo=linkedin)](https://linkedin.com/in/sahilshaikh-cs)

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<div align="center">

Made with ❤️ and 📸 by **Sahil Shaikh**

⭐ Star this repo if you liked it!

</div>
