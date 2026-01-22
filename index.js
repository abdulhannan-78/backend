import dotenv from "dotenv"
dotenv.config()  // Load environment variables first

import express from "express"
import mongoose from "mongoose"
import chatbotRoutes from "./routes/chatbot.routes.js"
import cors from "cors"


const app = express()

// Middlewares
app.use(express.json())
app.use(cors())

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch(error => console.error("❌ MongoDB connection error:", error))

// Routes
app.use("/bot/v1/", chatbotRoutes)

// Start server
const PORT = process.env.PORT || 4002
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`))
