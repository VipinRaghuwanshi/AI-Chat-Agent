# 🤖 AI Chat Agent (LangGraph + LangChain + Bun)

An advanced **AI Chat Agent** built using **LangChain, LangGraph, MongoDB, and Bun**, featuring persistent chat history, multi-thread conversations, and tool integration.

---

## 🚀 Features

* 🧠 AI-powered chat using Groq LLM
* 🔄 Multi-thread conversations (ChatGPT-style)
* 🗂️ Persistent chat history (MongoDB)
* 🧭 Sidebar with recent chats
* ⚡ LangGraph-based agent workflow
* 🔧 Tool integration (Tavily Search)
* 🚀 Ultra-fast runtime using **Bun**
* 🎨 Modern UI (React + Tailwind)

---

## 🧩 Architecture (LangGraph Flow)

![LangGraph Flow](./assets/graph.png)

### 🧠 Workflow Explanation

* **Start → Agent Node**
* Agent decides:

  * Call tools ❓
  * End response ✅
* **Tools Node** executes external APIs
* Flow loops until completion

---

## ⚙️ Tech Stack

| Layer    | Tech                  |
| -------- | --------------------- |
| Runtime  | **Bun** ⚡             |
| Frontend | React + Tailwind      |
| Backend  | Bun + Express         |
| AI       | LangChain + LangGraph |
| Database | MongoDB               |
| LLM      | Groq                  |
| Tools    | Tavily Search         |

---

## 📁 Project Structure

```
AI-Chat-Agent/
│
├── frontend/         # React frontend (Vite)
├── models/           # MongoDB schemas
├── db.js             # Database connection
├── index.js          # Server (Bun runtime)
├── .env              # Environment variables
└── README.md
```

---

## 🛠️ Installation (Bun)

### 1️⃣ Clone repository

```bash
git clone https://github.com/YOUR_USERNAME/AI-Chat-Agent.git
cd AI-Chat-Agent
```

---

### 2️⃣ Install dependencies

```bash
bun install
```

---

### 3️⃣ Setup environment variables

Create `.env` file:

```
GROQ_API_KEY=your_key
MONGO_URI=your_mongodb_url
TAVILY_API_KEY=your_key
```

---

### 4️⃣ Run backend (Bun ⚡)

```bash
bun run index.js
```

---

### 5️⃣ Run frontend

```bash
cd frontend
bun install
bun run dev
```

---

## 🧪 API Endpoints

### 🔹 Chat

```
POST /chat
```

### 🔹 History

```
GET /history?threadId=...
```

### 🔹 Threads

```
GET /threads
```

---

## 🧠 Agent Logic (LangGraph)

* Uses **state-based workflow**
* Supports **conditional edges**
* Dynamically calls tools when needed
* Maintains **conversation memory**

---

## 🌍 Future Improvements

* 🔍 Search chats
* 🗑️ Delete / Rename threads
* ⚡ Streaming responses
* 📌 Pin chats


