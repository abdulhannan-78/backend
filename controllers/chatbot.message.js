import User from "../models/user.model.js"
import Bot from "../models/bot.model.js"

export const Message = async (req, res) => {
  try {
    const { text } = req.body

    if (!text || !text.trim()) {
      return res.status(400).json({ success: false, error: "Text cannot be empty" })
    }

    const normalizedText = text.toLowerCase().trim()

    // Save user message
    const userMessage = await User.create({
      sender: "user",
      text: normalizedText
    })

    // Bot responses
    const botResponses = [
  { question: "hello", answer: "Hello! How can I help you today?" },
  { question: "hi", answer: "Hi there! 😊" },
  { question: "hey", answer: "Hey! What can I do for you?" },
  { question: "good morning", answer: "Good morning! ☀️" },
  { question: "good afternoon", answer: "Good afternoon!" },
  { question: "good evening", answer: "Good evening! 🌆" },
  { question: "good night", answer: "Good night! 🌙 Sleep well." },

  { question: "how are you", answer: "I'm doing great! Thanks for asking." },
  { question: "how r u", answer: "I'm doing great! Thanks for asking." },
  { question: "h r u", answer: "I'm doing great! Thanks for asking." },
  { question: "what is your name", answer: "I am your friendly chatbot." },
  { question: "who created you", answer: "I was created by a developer using JavaScript and AI logic." },

  { question: "what is ai", answer: "AI stands for Artificial Intelligence. It enables machines to think and learn." },
  { question: "what is machine learning", answer: "Machine learning is a subset of AI that allows systems to learn from data." },
  { question: "what is deep learning", answer: "Deep learning uses neural networks to analyze complex data." },

  { question: "what is mern stack", answer: "MERN stack includes MongoDB, Express, React, and Node.js." },
  { question: "what is mongodb", answer: "MongoDB is a NoSQL database that stores data in JSON-like documents." },
  { question: "what is express", answer: "Express is a fast backend framework for Node.js." },
  { question: "what is react", answer: "React is a JavaScript library for building user interfaces." },
  { question: "what is nodejs", answer: "Node.js is a runtime environment that allows JavaScript to run on the server." },

  { question: "what is javascript", answer: "JavaScript is a programming language used for web development." },
  { question: "what is html", answer: "HTML is the structure of a webpage." },
  { question: "what is css", answer: "CSS is used to style web pages." },

  { question: "what is api", answer: "API allows applications to communicate with each other." },
  { question: "what is rest api", answer: "REST API follows HTTP methods like GET, POST, PUT, DELETE." },
  { question: "what is json", answer: "JSON is a lightweight data format used in APIs." },

  { question: "what is backend", answer: "Backend handles server logic and database operations." },
  { question: "what is frontend", answer: "Frontend is the user interface of an application." },
  { question: "what is full stack developer", answer: "A full stack developer works on both frontend and backend." },

  { question: "what is database", answer: "A database stores and manages data efficiently." },
  { question: "what is sql", answer: "SQL is used to manage relational databases." },
  { question: "what is nosql", answer: "NoSQL databases store data in flexible formats." },

  { question: "what is authentication", answer: "Authentication verifies user identity." },
  { question: "what is authorization", answer: "Authorization determines access permissions." },

  { question: "what is cloud computing", answer: "Cloud computing delivers services over the internet." },
  { question: "what is aws", answer: "AWS is Amazon's cloud computing platform." },
  { question: "what is docker", answer: "Docker is used to containerize applications." },

  { question: "what is git", answer: "Git is a version control system." },
  { question: "what is github", answer: "GitHub hosts Git repositories online." },

  { question: "what is debugging", answer: "Debugging is finding and fixing errors in code." },
  { question: "what is algorithm", answer: "An algorithm is a step-by-step problem-solving method." },

  { question: "what is data structure", answer: "Data structures organize and store data efficiently." },
  { question: "what is array", answer: "An array stores multiple values in a single variable." },
  { question: "what is object", answer: "An object stores data as key-value pairs." },

  { question: "what is loop", answer: "A loop repeats code multiple times." },
  { question: "what is function", answer: "A function is reusable block of code." },

  { question: "thank you", answer: "You're welcome! 😊" },
  { question: "thanks", answer: "Happy to help!" },
  { question: "H r u", answer: "Good!😊"},
  { question: "bye", answer: "Goodbye! 👋 Have a great day!" },
  { question: "see you", answer: "See you soon! 😊" }
  
]


    // Find a matching response
    const match = botResponses.find(item => normalizedText.includes(item.question))

    const botText = match ? match.answer : "Sorry 😕 I don't understand that yet, but I'm learning every day!"


    // Save bot response
    const botMessage = await Bot.create({
      sender: "bot",
      text: botText
    })

    return res.status(200).json({
      success: true,
      userMessage: userMessage.text,
      botMessage: botMessage.text
    })

  } catch (error) {
    console.error("Message Controller Error:", error)
    return res.status(500).json({
      success: false,
      error: error.message
    })
  }
}
