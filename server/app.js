const express = require("express");
const cors = require("cors");
const userRouter = require("./routes/userRouter");

const app = express();

// middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/v1/users", userRouter);
module.exports = app;
