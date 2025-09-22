const express = require("express");
const session = require("express-session");
const cookieParser = require("cookie-parser");
const nodemailer = require("nodemailer");
const { auth } = require("./middleware/auth");
const { connection } = require("./config/db");
const { userRouter } = require("./routes/user.route");

const app = express();
app.use(express.json());

app.use(cookieParser());

app.use("/user", userRouter);

//nodemailer transporter configuration

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "sirishak355@gmail.com",
    pass: process.env.GOOGLE_PASS,
  },
});

//OTP GENERATOR

const otpGenerator = () => {
  let otp = "";
  for (let i = 0; i < 6; i++) {
    otp += Math.floor(Math.random() * 10);
  }
  return otp;
};

//setting session storage
app.use(
  session({
    secret: "secret",
    resave: false,
    saveUninitialized: true,
  })
);

app.get("/", (req, res) => {
  res.send("Testing the backend app");
});

app.get("/protected", auth, (req, res) => {
  res.send("protected data");
});

app.get("/get-otp", auth, (req, res) => {
  const { email } = req.user;
  const otp = otpGenerator();

  transporter
    .sendMail({
      to: [email],
      from: "sirishak355@gmail.com",
      subject: "OTP Verification",
      text: `Your OTP for resetting the password is ${otp}`,
    })
    .then((info) => {
      
      console.log("res while sending email",res);
      req.session.OTP = otp;
      res.send("Email was sent successfully");
      
    })
    .catch((error) => {
      console.log("Error while sending email", error);
      res.status(500).send({ msg: "please enter valid email details" });
    });
});

app.get("/verify-otp", auth, (req, res) => {
  const { OTP } = req.query;
  const serverOTP = req.session.OTP;

  if (OTP === serverOTP) {
    //provide some file/link for resetting password
    res.send("OTP verified");
  } else {
    res.send("Wrong OTP");
  }
});

app.listen("8080", async () => {
  try {
    await connection;
    console.log("connected to db successfully");
  } catch (error) {
    console.log("Error while connecting to db");
    console.log(error);
  }
  console.log("Listening to port 8080");
});
