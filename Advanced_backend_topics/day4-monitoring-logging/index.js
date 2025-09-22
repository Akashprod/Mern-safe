const express = require("express");
const winston = require("winston");
// const expressWinston = require("express-winston");
// const logger = require("./logger");
const { createLogger, format, transports } = require("winston");
const { combine, timestamp, label, printf,prettyPrint } = format;

const app = express();

// app.use(
//   expressWinston.logger({
//     transports: [
//     //   new winston.transports.Console({
//     //     json: true,
//     //     colorize: true,
//     //     level: "info",
//     //   }),
//       new winston.transports.File({
//         level : "info",
//         filename : "infoLogs.log"
//       })
//     ],
//   })
// );

const CATEGORY = "winston custom format";
const customFormat = printf(({ level,label, message, timestamp }) => {
  return `${timestamp} [${label}] ${level}:${message}`
});

const logger = createLogger({
  level: "debug",
  format: combine(
    label({
      label: CATEGORY,
    }),
    timestamp({
        format:"MMMM-DD-YYYY HH:mm:ss"
    }),
    prettyPrint()
  ),
//   transports : [new winston.transports.Console()],
transports : [new winston.transports.File({
    filename:"logs/logInfo.log"
}),
new winston.transports.File({
    level : "error",
    filename:"logs/errorInfo.log"
})],
});

app.get("/event", (req, res, next) => {
  try {
    throw new Error("!not user");
  } catch (error) {
    logger.error("event:error-unauthenticated user");
    res.status(500).send("error...");
  }
});

app.get("/", (req, res, next) => {
  logger.log("debug", "hello,winston");
  logger.debug("this is home '/' route");
  res.status(200).send("logging hello world");
});

app.get("/results", (req, res) => {
  res.send("results");
});

app.get("/reports", (req, res) => {
  res.send("reports");
});

app.listen("8080", () => {
  console.log("Running on port 8080");
});
