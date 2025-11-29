// appRoutes.js
const express = require("express");
const router = express.Router();
const { getUsers, createUser, updateUser } = require("./appController");

router.get("/req", getUsers);
router.post("/users-get", createUser);
router.put("/update/:id", updateUser); // PUT route

module.exports = router;
