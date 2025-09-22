const express = require("express");

const app = express();
app.use(express.json());

const client_id = "Ov23liSnQvkYqpmZuLAW";
const client_secret = "8b53300776d9ef135faa19aa8782d7811c8f485f";
temp_code = "code=7c81c32bf34b7d076a4e";

app.get("/", (req, res) => {
  res.send("Base end point");
});

app.get("/login", (req, res) => {
  res.sendFile(__dirname + "/index.html");
});

app.get("/auth/github", async (req, res) => {
  const { code } = req.query;

  const accessToken = await fetch(
    "https://github.com/login/oauth/access_token",
    {
      method: "POST",
      headers: {
        Accept: "application/json",
        "content-type": "application/json",
      },
      body: JSON.stringify({ client_id, client_secret, code }),
    }
  )
    .then((res) => res.json())
    .catch((err) => console.log(err));

  const user = await fetch("https://api.github.com/user", {
    headers: {
      Authorization: `Bearer ${accessToken.access_token}`,
    },
  })
    .then((res) => res.json())
    .catch((err) => console.log(err));

    console.log(user);

  res.send("signIn with Github successful");
});

app.listen("8080", () => {
  console.log("Running on server 8080");
});
