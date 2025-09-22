const express = require("express");
const Redis = require("ioredis");

const { connection } = require("./db");
const { GoldModel } = require("./goldModel");

const app = express();
const redis = new Redis();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Welcome to redis session");
});

// app.get("/goldrate",async (req,res)=>{

//     const goldRate =  GoldModel.findOne({name:"Gold"});
//     res.send({goldrate : goldRate.price});
// });

//redis
app.get("/goldrate", async (req, res) => {
  redis.get("goldRateRedis", async (err, result) => {
    if (err) {
      console.log("error while getting gold rate from redis");
      console.error(err);
    } else {
      if (result) {
        console.log("redis data", result);
        res.send({ goldrate: result });
      } else {
        const goldRatefromdb = await GoldModel.findOne({ name: "Gold" });
        res.send({ goldrate: goldRatefromdb.price });
      }
    }
  });
});

// app.post("/goldrate", async (req, res) => {
//   const { gold_rate } = req.body;
//   const goldrate = new GoldModel({ price: gold_rate });
//   await goldrate.save();
//   res.send("stored successfully");
// });

app.post("/goldrate", async (req, res) => {
  const { gold_rate } = req.body;
  await GoldModel.updateOne(
    { name: "Gold" },
    { price: gold_rate },
    { upsert: true }
  );
  redis.set("goldRateRedis", gold_rate, "EX", 120);

  res.send("stored successfully");
});

app.listen(8080, async () => {
  try {
    await connection;
    console.log("connected to db successfully");
  } catch (error) {
    console.log("error while connecting to db");
  }
  console.log("Running on port 8080");
});
