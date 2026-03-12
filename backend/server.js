const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const propertyRoutes = require("./routes/propertyRoutes");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/propertydb")
.then(()=>console.log("MongoDB Connected"));

app.use("/api/property", propertyRoutes);

app.listen(5000,()=>{
console.log("Server running on port 5000");
});