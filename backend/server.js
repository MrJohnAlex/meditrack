const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// Sample Route
app.get("/", (req, res) => {
  res.send("API is running...");
});

app.listen(5000, () => console.log("App is running on 5000"));
