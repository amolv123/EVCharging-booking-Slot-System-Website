// const express = require("express");
// const mongoose = require("mongoose");
// const bodyParser = require("body-parser");
// const bcrypt = require("bcryptjs");

// const app = express();

// // Middleware
// app.use(bodyParser.urlencoded({ extended: true }));
// app.use(express.static("public"));

// // MongoDB connection
// mongoose.connect("mongodb://127.0.0.1:27017/loginDB");

// // Schema
// const userSchema = new mongoose.Schema({
//     email: String,
//     password: String
// });

// const User = mongoose.model("User", userSchema);

// // Register Route
// app.post("/register", async (req, res) => {

//     const hashedPassword = await bcrypt.hash(req.body.password, 10);

//     const newUser = new User({
//         email: req.body.email,
//         password: hashedPassword
//     });

//     await newUser.save();
//     res.send("User Registered Successfully");
// });

// // Login Route
// app.post("/login", async (req, res) => {

//     const user = await User.findOne({ email: req.body.email });

//     if (!user) {
//         return res.send("User not found");
//     }

//     const isMatch = await bcrypt.compare(req.body.password, user.password);

//     if (isMatch) {
//         res.send("Login Successful");
//     } else {
//         res.send("Invalid Password");
//     }
// });

// app.listen(3000, () => {
//     console.log("Server running on port 3000");
// });