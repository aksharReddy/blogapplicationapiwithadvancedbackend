import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import { FRONTEND_URL } from "./config/config.js";

export const app = express();

/*
  Core Middlewares
*/

// CORS configuration
app.use(
  cors({
    origin: FRONTEND_URL,
    credentials: true,
  })
);

// Parse incoming JSON
app.use(express.json());

// Parse form data
app.use(express.urlencoded({ extended: true }));

// Parse cookies
app.use(cookieParser());

/*
  Health Check Route
*/

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Backend is working",
  });
});