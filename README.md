# 🗂️ Task Manager

A full-stack Task Manager web app built with **Next.js (App Router)**, **TypeScript**, **TailwindCSS**, and **PostgreSQL** via **Supabase**. This project was developed as part of an internship technical challenge for **SimpleTruss**.

## 🚀 Features

- 🔐 **User Authentication** via Supabase
- ✅ **CRUD Operations** for tasks using RESTful APIs
- 📌 **Priority Filter** to search and sort tasks by urgency
- 🌿 **Serverless API Routes** with Next.js App Router
- 🧪 **Test Coverage** with Postman collections and Jest
- 🗃️ **Database Schema Migration** using Drizzle ORM

## 🛠️ Tech Stack

| Frontend        | Backend         | Database        | Auth           | Tooling & Testing   |
|-----------------|-----------------|------------------|----------------|---------------------|
| Next.js 14 (App Router) | Node.js (API routes) | PostgreSQL (via Supabase) | Supabase Auth | Drizzle ORM, Postman, Jest |
| TypeScript      | RESTful APIs    | Drizzle ORM      | JWT (Supabase) | TailwindCSS         |


## 🧪 Testing

- **Postman** was used to test and automate API routes
- **Jest** was implemented for unit testing core logic
npm run test

## 🧰 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/task-manager.git
cd task-manager
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

```bash
SUPABASE_URL=your-supabase-url
SUPABASE_ANON_KEY=your-anon-key
```

### 4. Run the development server

```bash
npm run dev
```

### 5. Run tests

```bash
npm run test
```
