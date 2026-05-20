const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express()

app.use(cors());
app.use(express.json());
const routes= require("./routes");
app.use("/api", routes)

mongoose.connect("mongodb://127.0.0.1:27017/expenseDB");

app.listen(5000, () => {
  console.log("Server running on port 5000");
});