const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();
const JWT_SECRET = process.env.JWT_SECRET || "prepquant_secret_2024";
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/prepquant";

app.use(cors());
app.use(express.json());

mongoose.connect(MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
}, { timestamps: true });

const User = mongoose.model("User", userSchema);

// ─── AUTH MIDDLEWARE ───────────────────────────────────────────────────────────
const auth = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "No token" });
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ message: "Invalid token" });
  }
};

// ─── AUTH ROUTES ──────────────────────────────────────────────────────────────
app.post("/register", async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password)
    return res.status(400).json({ message: "All fields required" });
  const exists = await User.findOne({ email });
  if (exists) return res.status(400).json({ message: "Email already registered" });
  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, password: hashed });
  res.json({ message: "Registered successfully", userId: user._id });
});

app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ message: "Invalid credentials" });
  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(400).json({ message: "Invalid credentials" });
  const token = jwt.sign({ id: user._id, name: user.name, email }, JWT_SECRET, {
    expiresIn: "7d",
  });
  res.json({ token, user: { id: user._id, name: user.name, email } });
});

// ─── QUESTIONS DATA ───────────────────────────────────────────────────────────
const questionsDB = {
  arithmetic: [
    { id: 1, question: "What is 25% of 200?", options: ["25", "50", "75", "100"], answer: "50" },
    { id: 2, question: "A train travels 360 km in 4 hours. What is its speed?", options: ["80 km/h", "90 km/h", "100 km/h", "70 km/h"], answer: "90 km/h" },
    { id: 3, question: "If CP = ₹800 and SP = ₹1000, what is the profit %?", options: ["20%", "25%", "15%", "30%"], answer: "25%" },
    { id: 4, question: "Simple Interest on ₹5000 at 8% per annum for 3 years?", options: ["₹1000", "₹1200", "₹1500", "₹1800"], answer: "₹1200" },
    { id: 5, question: "What is 15% of 300?", options: ["30", "45", "60", "75"], answer: "45" },
    { id: 6, question: "A pipe fills a tank in 6 hours. Another empties it in 12 hours. Together?", options: ["12 hrs", "6 hrs", "4 hrs", "8 hrs"], answer: "12 hrs" },
    { id: 7, question: "Two numbers are in ratio 3:5. Their sum is 96. Find the larger number.", options: ["36", "60", "48", "72"], answer: "60" },
    { id: 8, question: "What is the LCM of 12 and 18?", options: ["24", "36", "48", "72"], answer: "36" },
    { id: 9, question: "A man walks 5 km in 1 hour. How long to walk 20 km?", options: ["2 hrs", "3 hrs", "4 hrs", "5 hrs"], answer: "4 hrs" },
    { id: 10, question: "Compound Interest on ₹1000 at 10% for 2 years?", options: ["₹200", "₹210", "₹220", "₹250"], answer: "₹210" },
  ],
  logical: [
    { id: 1, question: "If all roses are flowers and all flowers are plants, then all roses are?", options: ["Animals", "Plants", "Trees", "Fruits"], answer: "Plants" },
    { id: 2, question: "Find the odd one out: 2, 3, 5, 7, 9, 11", options: ["2", "9", "11", "5"], answer: "9" },
    { id: 3, question: "A is B's sister. B is C's brother. C is D's father. How is A related to D?", options: ["Mother", "Aunt", "Sister", "Grandmother"], answer: "Aunt" },
    { id: 4, question: "If MANGO is coded as OCPIQ, how is APPLE coded?", options: ["CRRNG", "CRRNF", "BQQMF", "DSSOH"], answer: "CRRNG" },
    { id: 5, question: "Complete the series: 2, 6, 12, 20, 30, ?", options: ["40", "42", "44", "46"], answer: "42" },
    { id: 6, question: "In a row of 40 students, Ravi is 15th from left. What is his position from right?", options: ["24", "25", "26", "27"], answer: "26" },
    { id: 7, question: "Which number replaces the '?': 4, 9, 16, 25, ?", options: ["30", "36", "49", "64"], answer: "36" },
    { id: 8, question: "If today is Monday, what day will it be after 100 days?", options: ["Tuesday", "Wednesday", "Thursday", "Friday"], answer: "Wednesday" },
    { id: 9, question: "A clock shows 3:15. What is the angle between the hands?", options: ["0°", "7.5°", "15°", "22.5°"], answer: "7.5°" },
    { id: 10, question: "Find the missing: ACE, BDF, CEG, ?", options: ["DFH", "EGI", "CFH", "DGI"], answer: "DFH" },
  ],
  english: [
    { id: 1, question: "Choose the correct synonym of 'Benevolent':", options: ["Cruel", "Kind", "Angry", "Lazy"], answer: "Kind" },
    { id: 2, question: "Choose the antonym of 'Verbose':", options: ["Talkative", "Concise", "Loud", "Fluent"], answer: "Concise" },
    { id: 3, question: "Fill in the blank: She _____ to school every day.", options: ["go", "goes", "going", "gone"], answer: "goes" },
    { id: 4, question: "Identify the error: 'He don't know the answer.'", options: ["He", "don't", "know", "answer"], answer: "don't" },
    { id: 5, question: "Choose the correct passive voice: 'She writes a letter.'", options: ["A letter is written by her.", "A letter was written by her.", "A letter has been written.", "A letter will be written."], answer: "A letter is written by her." },
    { id: 6, question: "Choose the correct spelling:", options: ["Accomodation", "Accommodation", "Acommodation", "Acomodation"], answer: "Accommodation" },
    { id: 7, question: "Meaning of idiom 'Bite the bullet':", options: ["Eat fast", "Endure pain bravely", "Shoot someone", "Be cowardly"], answer: "Endure pain bravely" },
    { id: 8, question: "Choose the correct article: '_____ honest man is respected.'", options: ["A", "An", "The", "No article"], answer: "An" },
    { id: 9, question: "Which sentence is grammatically correct?", options: ["I am knowing him.", "I know him.", "I am know him.", "I knows him."], answer: "I know him." },
    { id: 10, question: "One word substitution for 'Fear of water':", options: ["Claustrophobia", "Hydrophobia", "Acrophobia", "Xenophobia"], answer: "Hydrophobia" },
  ],
  computer: [
    { id: 1, question: "What does CPU stand for?", options: ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Core Processing Unit"], answer: "Central Processing Unit" },
    { id: 2, question: "Which is the fastest memory in a computer?", options: ["RAM", "ROM", "Cache", "Hard Disk"], answer: "Cache" },
    { id: 3, question: "What is the full form of HTTP?", options: ["HyperText Transfer Protocol", "High Transfer Text Protocol", "HyperText Transmission Protocol", "High Text Transfer Protocol"], answer: "HyperText Transfer Protocol" },
    { id: 4, question: "Which generation of computers used transistors?", options: ["1st", "2nd", "3rd", "4th"], answer: "2nd" },
    { id: 5, question: "What does RAM stand for?", options: ["Random Access Memory", "Read Access Memory", "Rapid Access Memory", "Remote Access Memory"], answer: "Random Access Memory" },
    { id: 6, question: "Which language is closest to machine language?", options: ["Python", "Java", "Assembly", "C++"], answer: "Assembly" },
    { id: 7, question: "What is the binary equivalent of decimal 10?", options: ["1000", "1010", "1100", "1001"], answer: "1010" },
    { id: 8, question: "Which protocol is used to send emails?", options: ["FTP", "HTTP", "SMTP", "TCP"], answer: "SMTP" },
    { id: 9, question: "What is the full form of URL?", options: ["Uniform Resource Locator", "Universal Resource Link", "Uniform Retrieval Locator", "Universal Retrieval Link"], answer: "Uniform Resource Locator" },
    { id: 10, question: "Which of the following is an input device?", options: ["Monitor", "Printer", "Scanner", "Speaker"], answer: "Scanner" },
  ],
};

// ─── QUESTION ROUTES (protected) ─────────────────────────────────────────────
app.get("/questions/:subject", auth, (req, res) => {
  const { subject } = req.params;
  const data = questionsDB[subject];
  if (!data) return res.status(404).json({ message: "Subject not found" });
  res.json(data);
});

app.listen(5001, () => console.log("Server running on port 5001"));
