# 🚀 LangGraph Multi-Agent System

> A production-ready **Multi-Agent AI System** built using LangGraph, where multiple intelligent agents collaborate to generate accurate, structured, and self-improving responses.

---

## 🧠 Overview

This project demonstrates how to design and implement a **multi-agent architecture** using LLMs, tools, and memory.

Instead of relying on a single AI model, this system divides responsibilities across multiple agents:

* 🔍 **Research Agent** → Gathers real-time information
* ✍️ **Answer Agent** → Generates structured responses
* 🧠 **Critic Agent** → Reviews and improves output

This results in a **more accurate, reliable, and scalable AI system**.

---

## ⚙️ Architecture

```
User Input
   ↓
🔍 Research Agent
   ↓
🌐 Tavily Search Tool
   ↓
✍️ Answer Agent
   ↓
🧠 Critic Agent
   ↓
✅ Final Response
```

---

## ✨ Key Features

* 🤖 Multi-Agent AI System (LangGraph)
* 🔗 Tool Integration (Tavily Search API)
* 🧠 Self-Correcting Responses (Critic Agent)
* 💾 Persistent Memory (Thread-based conversations)
* 🗄️ MongoDB for chat history & threads
* ⚡ REST API with Express.js
* ⚡ **Ultra-fast runtime using Bun**
* 🔄 Scalable architecture for SaaS applications

---

## 🛠️ Tech Stack

* **Bun ⚡ (Runtime)**
* Express.js
* MongoDB
* LangGraph
* Groq LLM
* Tavily Search API

---

## 📡 API Endpoints

### 🔹 POST `/chat`

```json
{
  "message": "Explain AI agents",
  "threadId": "123"
}
```

### 🔹 GET `/history`

```
/history?threadId=123
```

### 🔹 GET `/threads`

```
/threads
```

---

## ⚡ Installation & Setup

```bash
bun install
```

---

## ▶️ Run Server

```bash
bun run index.js
```

---

## 🚀 Future Enhancements

* 🔐 User Authentication (JWT / Firebase)
* 💳 Subscription System (Stripe)
* 🌐 Frontend UI (React / Next.js)
* 📊 Usage tracking & analytics
* 🔄 Workflow automation (n8n integration)
* 🧩 Advanced multi-agent orchestration

---

## 💡 Why This Project Matters

This project showcases:

* Advanced **AI system design (Multi-Agent Architecture)**
* Integration of **LLMs + Tools + Memory**
* Real-world backend engineering practices
* Foundation for building scalable **AI SaaS products**

---
