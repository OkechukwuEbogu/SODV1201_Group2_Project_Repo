import express from "express";
import { existsSync, readFileSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const loginDetailsDataset = path.join(__dirname, "loginDetails.json");

const port = 4000;
const app = express();
// app.use(urlencoded({ extended: true }));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});
app.get("/coworker", (req, res) => {
  res.sendFile(path.join(__dirname, "coworker.html"));
});
app.get("/login", (req, res) => {
  res.sendFile(path.join(__dirname, "login.html"));
});
app.get("/owner", (req, res) => {
  res.sendFile(path.join(__dirname, "owner.html"));
});
app.get("/general", (req, res) => {
  res.sendFile(path.join(__dirname, "general.html"));
});
app.post("/submit", (req, res) => {
  const { username, password, email } = req.body;
  console.log(username, password, email);
  const loginDetails = existsSync(loginDetailsDataset)
    ? JSON.parse(readFileSync(loginDetailsDataset))
    : [];
  const id = loginDetails.length + 1;
  const newLoginDetails = { id, username, password, email };
  loginDetails.push(newLoginDetails);
  res.send(`${username}'s data has been recieved`);
});

app.listen(port, () => {
  console.log("server is running at http://localhost:4000");
});
