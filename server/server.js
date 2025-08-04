import express from "express";
import cors from "cors";
import dotenv from "dotenv";

const app = express();

app.use(express.json());
app.use(cors());

dotenv.config();

console.log("my super secret env key is", process.env.MY_VERY_SECRET_KEY);
console.log(
  "my super secret password is",
  process.env.MY_SUPER_SECRET_PASSWORD
);

app.get("/", function (req, res) {
  res.send("you are looking at my root route");
});

app.listen(8080, function () {
  console.log(`Server running on port: 8080`);
});
