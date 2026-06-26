const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// ✅ CONNECT ROUTES HERE
app.use("/api", require("./routes/api"));

// DB connect
mongoose.connect("mongodb://127.0.0.1:27017/sms")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// server
app.listen(5000, () => console.log("Server running on port 5000"));