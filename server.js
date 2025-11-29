require("dotenv").config();
const express = require("express");
const app = express();
const userRoutes = require("./appRoutes");

app.use(express.json());
app.use("/api/users", userRoutes);

const PORT = process.env.PORT || 3002;
console.log("Server file loaded");
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
