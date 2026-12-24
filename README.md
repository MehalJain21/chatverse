# ChatVerse 💬✨
A pixel-style real-time chat app with an AI helper.

## Features
- Signup and login (JWT)
- Private and group chat
- Online status and typing indicator
- Image sharing
- AI summary and reply suggestions, with backup models
- Message search

## Tech Stack
React, Vite, Node.js, Express 5, Socket.io, PostgreSQL, Prisma 7, Cloudinary, Gemini

## Run Locally
1. In `server`: copy `.env.example` to `.env` and fill the values
2. In `server`: `npm install`, `npx prisma migrate dev`, `npx prisma generate`, `npm run dev`
3. In `client`: `npm install`, `npm run dev`

🔗 Live demo:  https://chatverse-swart.vercel.app