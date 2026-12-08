const express = require("express");
const cors = require("cors");
require("dotenv").config();
const mongoose = require("mongoose");


const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth",require("./routes/auth"));
app.use("/api/bookings",require("./routes/bookings"));
mongoose
   .connect(process.env.MONGO_URI)
   .then(()=> console.log("MongoDB connected"))
   .catch((err)=> console.log("DB error:",err.message));

app.get("/", (req, res) => {
  res.send("Booking API is running");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
