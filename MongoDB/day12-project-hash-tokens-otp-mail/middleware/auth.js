const { BlackList } = require("../models/blacklist.model");
const jwt = require("jsonwebtoken");
const express = require("express");
const app = express();
app.use(express.json());

const auth = async (req, res, next) => {
  try {
    const { accessToken } = req.cookies;
    if (!accessToken) {
     return res.status(400).send({
        msg: "error while getting accessToken at auth,invalid access token",
      });
    }

    const isTokenBlacklisted = await BlackList.findOne({ token: accessToken });
    if (isTokenBlacklisted) {
     return res
        .status(400)
        .send({ msg: "token blacklisted, please get new accessToken" });
    }

    jwt.verify(accessToken, "ATSECRET", async (error, decoded) => {
      if (error) {
        console.log("error while verifying jwt accessToken", error);
        const newAccessToken = await fetch(
          "http://localhost:8080/user/refresh-token",
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: req.cookies.accessToken,
            },
          }
        ).then((res) => res.json());
        res.cookie("accessToken", newAccessToken, { maxAge: 1000 * 60 });
       return next();
      } else {
        // console.log("decoded", decoded);
        req.user = decoded;
       return next();
      }
    });
  } catch (error) {
    console.log("error while authenticating using mw", error);
   return res.status(400).send({ msg: "Please authenticate properly" });
  }
};

module.exports = { auth };
