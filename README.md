# 🌐 Frontend – Angular Application

This is the frontend of the project built using **Angular**.
It connects to a backend API built with **Node.js + Express** and supports authentication, product management, and dashboard features.

---

# 📦 Tech Stack

* Angular
* TypeScript
* RxJS
* Angular Router
* HTTP Client

---

# ⚠️ Important Notes (Architecture)

* 🔐 **Authentication (Login/Register)** → Connected with **MySQL (localhost)**
* 📦 **Products**  → Connected with **MongoDB Atlas** (via backend API)
* 📦 **Dashboard APIs** → Uses the freesource weather api

👉 Backend handles both databases:

* MongoDB →  Business data (products, orders, etc.)
* MySQL → Auth

---

# 📁 Project Setup

## 🔹 1. Clone Repository

```bash id="q8n2k3"
git clone <your-frontend-repo-url>
cd assignmentFrontend
```

---

## 🔹 2. Install Dependencies

```bash id="6w0m9f"
npm install
```

---

# ▶️ Run the Application

## 🔹 Development Mode

```bash id="r0v8dl"
ng serve
```

👉 Open:

```id="8sh1k9"
http://localhost:4200
```

---

## 🔹 Production Build

```bash id="t4q2zy"
npm run build
```

👉 Output will be generated in:

```id="l3v9ke"
dist/assignmentFrontend
```

---

# 🔐 Authentication Flow

1. User registers/logs in via Angular UI
2. Request goes to backend API
3. Backend:

   * Stores user in **MongoDB Atlas**
   * Generates JWT token
4. Token is returned and stored in browser (localStorage)

---

# 📡 API Integration

Frontend communicates with backend using:

```ts id="6y5o8n"
this.http.post(`${environment.apiUrl}/auth/login`, data)
```

---

# 🛠️ Scripts

```json id="8i7k3l"
"scripts": {
  "start": "ng serve",
  "build": "ng build"
}
```

---

# 🚀 Deployment

## 🔹 Build Command

```bash id="5z1yke"
npm run build
```

## 🔹 Output Directory

```id="3h0g7c"
dist/assignmentFrontend
```

👉 Deployed the frontend at
* Vercel

---

---

# 👨‍💻 Author

Aman Kumar

---

# 🎉 Done!

Frontend is now fully configured and ready to run 🚀
