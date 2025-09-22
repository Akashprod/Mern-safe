const express = require("express");
const { connection } = require("./config/db");
const { User } = require("./models/User.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { authMiddleware } = require("./middleware/authMiddleware");
const { blackList } = require("./blackList");
require("dotenv").config();

const app = express();

app.use(express.json());

app.post("/signup", async (req, res) => {
  try {
    const { email, password, role } = req.body;

    //check if this user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res
        .status(400)
        .json({ msg: "user with that email already exits" });
    }
    //create new user
    bcrypt.hash(password, 5, async (err, hash_password) => {
      const user = new User({ email, password: hash_password, role });
      await user.save();
      res.json("user created successfully");
    });
  } catch (error) {
    console.log("Error occurred while creating user");
    console.log(error);
    res
      .status(400)
      .send({ msg: "Error occurred while creating user", error: error });
  }
});

app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  //find by email

  const user = await User.findOne({ email });
  if (!user) {
    res.status(400).json({ msg: "Invalid username" });
  }

  //compare the password
  const isPasswordMatched = await bcrypt.compare(password, user.password);
  if (!isPasswordMatched) {
    res.status(400).json({ msg: "Incorrect password" });
  }

  //create jwt
  const accessToken = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
    expiresIn: 60,
  });

  const refreshToken = jwt.sign(
    { userId: user._id },
    process.env.REFRESH_SECRET,
    { expiresIn: 600 }
  );

  res.status(200).json({ msg: "Login successful", accessToken, refreshToken });
});

app.get("/notes", authMiddleware, async (req, res) => {
  await res.send("Notes...hehe");
});

app.get("/logout", authMiddleware, (req, res) => {
  const token = req.headers.authorization.split(" ")[1];
  if (!token) {
    console.log("error occurred while getting token in logout");
  }
  blackList.push(token);
  res.send("Logout successful");
});

app.get("/getnewtoken", async (req, res) => {
  const refreshToken = req.headers.authorization.split(" ")[1];
  if (!refreshToken) {
    console.log("error occurred while getting token in getnewtoken");
  }

  //verify refreshtoken
  const decoded = jwt.verify(refreshToken, process.env.REFRESH_SECRET);

  if (decoded) {
    const { userId } = decoded;
    const user = await User.findById(userId );
    if (!user) {
      res
        .status(400)
        .json({ msg: "Couldn't find the user while getting new token" });
    }
    //create new access token
    const accessToken = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: 60,
    });
    return res.send(accessToken);
  } else {
    res.status(400).send({ msg: "invalid refresh token, please login again" });
  }
});

app.listen("8080", async (req, res) => {
  try {
    await connection;
    console.log("connected to db successfully");
  } catch (error) {
    console.log("Error while making db connection");
    console.log(error);
  }
  console.log("Listening to port 8080");
});
