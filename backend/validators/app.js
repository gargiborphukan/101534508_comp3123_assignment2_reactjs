const express = require ("express")

//importing CORS to let the browser read responses form a difernt origin
const cors = require("cors");

const app = express()

//here the local vite frontend will aloow to read this APIs response
app.use(
    cors({
        origin: process.env.CORS_ORIGIN || "http://localhost:5173",
    })
);

module.exports = app