const nodemailer = require("nodemailer");

// Name	Hermann Kirlin
// Username	hermann.kirlin@ethereal.email – this account can not be used for inbound emails 
// Password	5PbCDvMzJfbTz3VeFS

const transporter = nodemailer.createTransport({
  host: "smtp.ethereal.email",
  port: 587,
  auth: {
    user: "hermann.kirlin@ethereal.email",
    pass: "5PbCDvMzJfbTz3VeFS",
  },
});

transporter
  .sendMail({
    from: '"hermann Kirli" <hermann.kirlin@ethereal.email>',
    to: "bar@example.com, baz@example.com",
    subject: "Hello ✔",
    text: "Hello world?", // plain‑text body
    html: "<b>Hello world?</b>", // HTML body
  })
  .then((res) => {
    console.log("email sent successfully");
    console.log(res);
  })
  .catch((err) => {
    console.log("failed while sending email");
    console.log(err);
  });
