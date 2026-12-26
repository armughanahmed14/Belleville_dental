
import express from "express";
import dotenv from "dotenv";

// Load secret settings from .env.local
dotenv.config({ path: ".env.local" });

// Import Belle's existing API handler
const { default: chatHandler } = await import("./api/chat.js");

const app = express();

app.use(express.json());

// Connect chatbot API
app.post("/api/chat", chatHandler);

// Display website files
app.use(express.static("."));

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Belleville Dental is running at http://localhost:${PORT}`);
});
