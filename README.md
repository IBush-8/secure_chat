# Secure Chat 🔐

A real-time, anonymous chat application built with **Next.js, TypeScript, Elysia, and Redis**.

Create a private chat room, share its unique link, and start a conversation without creating an account or revealing your identity. Each room is temporary and automatically expires after 10 minutes.

## ✨ Features

- **Anonymous Chat:** Communicate without registration or traditional user accounts.
- **Room Creation:** Create a unique chat room and receive a shareable link.
- **Private Conversations:** Each room supports up to two connected participants.
- **Real-Time Messaging:** Send and receive messages instantly.
- **Automatic Expiration:** Rooms and their conversations are automatically removed after 10 minutes.
- **Token-Based Authentication:** Secure room access using authentication tokens stored in HTTP-only cookies.
- **Responsive Interface:** A modern interface built with Next.js and Tailwind CSS.

## 🛠️ Tech Stack

This project was built using the technologies and development approach demonstrated in Josh Tried Coding's tutorial.

| Technology | Purpose |
|---|---|
| Next.js 16 | Frontend framework |
| React | UI development |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Elysia | Backend API framework |
| Redis (Upstash) | Data storage and room management |
| Upstash Realtime | Real-time communication |

## 🏗️ Architecture

The application is organized around three main parts:

- **Frontend:** Next.js handles the user interface, room creation, joining rooms, and chat experience.
- **Backend:** Elysia provides the API layer, including room and message operations.
- **Data & Real-Time Layer:** Redis manages room metadata and messages, while Upstash Realtime handles real-time updates.

### API Structure

The backend API is organized under the `/api` prefix and uses separate plugins for:

- `rooms` – Room creation, joining, and management.
- `messages` – Sending and managing chat messages.

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js or Bun
- A Redis database (Upstash)
- An Upstash Realtime configuration

### Installation

1. Clone the repository:

```bash
git clone https://github.com/IBush-8/secure_chat.git
```

2. Navigate to the project directory:

```bash
cd secure_chat
```

3. Install dependencies:

```bash
npm install
```

Or, using Bun:

```bash
bun install
```

4. Configure your environment variables.

Create a `.env.local` file and add the required configuration from the project's environment example.

5. Start the development server:

```bash
npm run dev
```

Or:

```bash
bun run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎯 Project Goals

This project was an opportunity to explore and practice modern full-stack development concepts, particularly:

- Building type-safe APIs with Elysia and TypeScript.
- Integrating Redis into a real-world application.
- Implementing real-time communication.
- Managing temporary data and room expiration.
- Working with authentication tokens and HTTP-only cookies.
- Connecting a Next.js frontend to a separate backend API.

## 🙏 Credits & Acknowledgements

This project was built by following the tutorial and implementation approach of **[Josh Tried Coding](https://www.youtube.com/@joshtriedcoding)**.

Special thanks to Josh for creating and sharing the original tutorial, explaining the technologies, and providing the foundation for this project.

The implementation follows his tutorial, including its technology stack and core development approach.

**Original Tutorial:**

[Build a Complete Real-Time Chat with Next.js 16, Redis, Tailwind (2025)](https://www.youtube.com/watch?v=D8CLV-MRH0k)

All credit for the original tutorial and its teaching materials belongs to Josh Tried Coding.

## 👨‍💻 Author

**Amir Mohammad Maleki (IBush-8)**

Backend Developer · Problem Solver · Product Builder

- GitHub: [@IBush-8](https://github.com/IBush-8)
- LinkedIn: [Amir Mohammad Maleki](https://www.linkedin.com/in/amir-mohammad-maleki-53511a424/)

---

<p align="center">
  Built with curiosity, code, and a lot of learning.
</p>