require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const username = encodeURIComponent(process.env.DATABASE_USERNAME);
const password = encodeURIComponent(process.env.DATABASE_PASSWORD);
const db_port = encodeURIComponent(process.env.MONGO_PORT);

const postRouter = require("./routes/postRoutes");
const userRouter = require("./routes/userRoutes");

const app = express();

const connectWithRetry = () => {
  mongoose
    .connect(
      `mongodb://${username}:${password}@mongo:${db_port}/?authSource=admin`,
    )
    .then(() => console.log("successfully connected to DB"))
    .catch((e) => {
      console.log(e);
      setTimeout(connectWithRetry, 5000);
    });
};

connectWithRetry();
app.use(express.json());
app.get("/", (req, res) => {
  res.send("<h2>Hello Docker!!</h2>");
});

//localhost:3000/posts
app.use("/posts", postRouter);

//localhost:3000/users
app.use("/users", userRouter);

const port = process.env.PORT || 3000;

app.listen(port, () => console.log(`listening on port ${port}`));
