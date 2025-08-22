require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const redis = require("redis");

const username = encodeURIComponent(process.env.DATABASE_USERNAME);
const password = encodeURIComponent(process.env.DATABASE_PASSWORD);
const db_port = encodeURIComponent(process.env.MONGO_PORT);
const redis_port = encodeURIComponent(process.env.REDIS_PORT);
const session_secret = encodeURIComponent(process.env.SESSION_SECRET);

let RedisStore = require("connect-redis")(session);
let redisClient = redis.createClient({
  host: "redis",
  port: `${redis_port}`,
});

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

app.enable("trust proxy");
app.use(
  session({
    store: new RedisStore({ client: redisClient }),
    secret: `${session_secret}`,
    cookie: {
      secure: false,
      resave: false,
      saveUninitialized: false,
      httpOnly: true,
      maxAge: 60000,
    },
  }),
);

app.use(express.json());
app.get("/api/v1", (req, res) => {
  res.send("<h2>Hello Docker!!</h2>");
  console.log("BINGO!");
});

//localhost:3000/posts
app.use("/api/v1/posts", postRouter);

//localhost:3000/users
app.use("/api/v1/users", userRouter);

const port = process.env.PORT || 3000;

app.listen(port, "0.0.0.0", () => console.log(`listening on port ${port}`));
