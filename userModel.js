const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/auth");

const userSchema = mongoose.Schema({
   username: {
    type: String,
    required: [true, "Username is required"],
    unique: [true, "Username must be unique"]
   },
   email: {
     type: String,
    required: [true, "email is required"],
    unique: [true, "email must be unique"]
   },
   password: {
    type: String,
    required: [true, "Password is required"]
   }
})

module.exports = mongoose.model("User", userSchema);