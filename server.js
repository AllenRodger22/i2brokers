const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

const leadRoutes = require("./routes/leadRoutes");
app.use("/api/leads", leadRoutes);

mongoose.connect(process.env.MONGO_URI)
  .then(() => app.listen(process.env.PORT || 5000, () => console.log("Servidor online!")))
  .catch(err => console.error(err));