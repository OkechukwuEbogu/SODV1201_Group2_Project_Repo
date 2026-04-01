import express from "express";
import { existsSync, readFileSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const loginDetailsDataset = path.join(__dirname, "loginDetails.json");

const port = 4000;
const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.static("view"));
app.use(express.json());
// Middleware: Check if logged in
function isAuthenticated(req, res, next) {
  if (req.session.user) return next();
  res.redirect("/login");
}
// Middleware: Check if Admin
function isAdmin(req, res, next) {
  if (req.session.user && req.session.user.role === "admin") {
    return next();
  }
  res
    .status(403)
    .json({ message: "Access Denied: Only Admin's Can View The Owner's Page" });
}

// --- Public Routes, no need for restrictions ---
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "view/home.html"));
});

app.get("/login", (req, res) => {
  res.sendFile(path.join(__dirname, "view/login.html"));
});

app.get("/signup", (req, res) => {
  res.sendFile(path.join(__dirname, "view/signup.html"));
});

// Protected Routes
app.get("/coworker", isAuthenticated, (req, res) => {
  res.sendFile(path.join(__dirname, "coworker.html"));
});
app.get("/owner", isAuthenticated, isAdmin, (req, res) => {
  res.sendFile(path.join(__dirname, "owner.html"));
});

// --- Auth API ---
app.post("/signup", (req, res) => {
  const { username, password, role } = req.body;
  let users = fs.existsSync(USERS_FILE)
    ? JSON.parse(fs.readFileSync(USERS_FILE))
    : [];

  const assignedRole = role || (users.length === 0 ? "admin" : "user");

  users.push({
    username,
    password: bcrypt.hashSync(password, 10),
    role: assignedRole,
  });

  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
  res.redirect("/login?success=registered");
});

app.post("/login", (req, res) => {
  const { username, password } = req.body;
  const users = fs.existsSync(USERS_FILE)
    ? JSON.parse(fs.readFileSync(USERS_FILE))
    : [];
  const user = users.find((u) => u.username === username);

  if (user && bcrypt.compareSync(password, user.password)) {
    req.session.user = { username: user.username, role: user.role };
    res.redirect("/dashboard");
  } else {
    res.redirect("/login?error=invalid");
  }
});

app.get("/logout", (req, res) => {
  req.session.destroy();
  res.redirect("/login");
});

app.listen(port, () => {
  console.log("server is running at http://localhost:4000");
});
