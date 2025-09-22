const jwt  = require("jsonwebtoken");
const { blackList } = require("../blackList");
const { User } = require("../models/User.model");
require("dotenv").config();

const authMiddleware = async (req, res, next) => {
  try {
    const token = req.headers.authorization.split(" ")[1];
    if (token) {
      if (blackList.includes(token)) {
        res.status(401).send({ msg: "Unauthorized" });
      }
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      console.log("checked decoded");
      const { userId } = decoded;

      //check if the user exists
      const user = await User.findById( userId );

      if (!user) {
        res.status(401).json({ msg: "Couldn't find user, Unauthorized" });
      }

      //attach the user to request

      req.user = user;
      next();
    } else {
      console.log("error while getting the token");
      res.status(400).send({ msg: "Please enter valid token" });
    }
  } catch (error) {
    res.status(400).send({ error });
    console.log("error occurred in middleware");
    console.log(error);
  }
};

module.exports = { authMiddleware };
