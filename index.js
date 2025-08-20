require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const username = encodeURIComponent(process.env.DATABASE_USERNAME);
const password = encodeURIComponent(process.env.DATABASE_PASSWORD);
const db_port = encodeURIComponent(process.env.MONGO_PORT);

const app = express();

mongoose
  .connect(
    "mongodb://${username}:${password}@mongo:${db_port}/?authSource=admin",
  )
  .then(() => console.log("successfully connected to DB"))
  .catch((e) => console.log(e));

app.get("/", (req, res) => {
  res.send("<h2>Hello Docker!!</h2>");
});

const port = process.env.PORT || 3000;

app.listen(port, () => console.log(`listening on port ${port}`));
