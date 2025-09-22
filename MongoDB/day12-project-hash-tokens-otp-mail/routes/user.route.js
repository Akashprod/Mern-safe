const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const Router = require("express");

const { User } = require("../models/user.model");
const { BlackList } = require("../models/blacklist.model");

const userRouter = Router();

userRouter.post("/signup", async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const isUserPresent = await User.findOne({ email });

    if (isUserPresent) {
      return res
        .status(400)
        .send({ msg: "email already exists, please try with another email" });
    }

    const hashedPassword = bcrypt.hashSync(password, 8);

    const newUser = new User({ ...req.body, password: hashedPassword });
    await newUser.save();
    res.send({ msg: "New user has been created", user: newUser });
  } catch (error) {
    console.log("Error while signing up");
    console.log(error);
    res.status(500).send({ msg: error.message });
  }
});

userRouter.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const isUserPresent = await User.findOne({ email });

    if (!isUserPresent) {
      return res
        .status(400)
        .send({ msg: "email doesn't exist, please signup and try again" });
    }

    const isPasswordMatched = bcrypt.compare(password, isUserPresent.password);

    if (!isPasswordMatched) {
      return res
        .status(400)
        .send({ msg: "password doesn't match, please enter valid password" });
    }

    const accessToken = jwt.sign(
      { email, role: isUserPresent.role },
      "ATSECRET",
      { expiresIn: 60 }
    );
    const refreshToken = jwt.sign(
      { email, role: isUserPresent.role },
      "RTSECRET",
      { expiresIn: 240 }
    );

    res.cookie("accessToken", accessToken, { maxAge: 1000 * 60 });
    res.cookie("refreshToken", refreshToken, { maxAge: 1000 * 60 * 3 });

    res.send({ msg: "Login successful", accessToken, refreshToken });
  } catch (error) {
    console.log("Error while logging in");
    console.log(error);
    res.status(500).send({ msg: error.message });
  }
});

userRouter.get("/logout", async (req, res) => {
  try {
    const { accessToken, refreshToken } = req.cookies;

    const blackListedAccessToken = new BlackList({ token: accessToken });
    await blackListedAccessToken.save();

    const blackListedRefreshToken = new BlackList({ token: refreshToken });
    await blackListedRefreshToken.save();

    res.send({ msg: "Logout successful" });
  } catch (error) {
    console.log("Error while logging out");
    console.log(error);
    res.status(500).send({ msg: error.message });
  }
});

userRouter.get("/refresh-token", async (req, res) => {
  try {
    const refreshToken =
      req.cookies.refreshToken || req?.headers?.authorization;

    const isRefreshTokenBlackListed = await BlackList.findOne({
      token: refreshToken,
    });

    if (isRefreshTokenBlackListed) {
      return res
        .status(400)
        .send({ msg: "Refresh token expired, please login again" });
    }

    const isRefreshTokenValid = jwt.verify(refreshToken, "RTSECRET");

    if (!isRefreshTokenValid) {
      return res
        .status(400)
        .send({ msg: "Refresh token invalid,please login again" });
    }

    const newAccessToken = jwt.sign(
      { email: isRefreshTokenValid.email, role: isRefreshTokenValid.role },
      "ATSECRET",
      { expiresIn: 60 }
    );
    res.cookie("accessToken", newAccessToken, { maxAge: 1000 * 60 });
    res.send({ msg: "New access token generated" });
  } catch (error) {
    if (error.message === "jwt expired") {
      return res
        .status(400)
        .send({ msg: "Refresh token expired, please login again" });
    }
    console.log("Error while getting refresh token");
    console.log(error);
    res.status(500).send({ msg: error.message });
  }
});

module.exports = { userRouter };
