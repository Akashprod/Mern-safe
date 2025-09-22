const { default: mongoose } = require("mongoose");

const userSchema = mongoose.Schema({
    email:String,
    password:String,
    role:String
});

const User = mongoose.model("Users",userSchema);

module.exports = {User}