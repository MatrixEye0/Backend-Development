// CORS = Cross-Origin Resource Sharing.
// It is a browser security mechanism that controls whether a frontend running on one origin is allowed to call an API running on another origin.
// origin = protocol + domain + port
// suppose i have api https://api.myapp.com and frontend in https://myapp.com Your backend can tell the browser: I allow requests from https://myapp.com.
// in cors we allow which access api or which not

const express = require("express");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit"); // set limit how many request at per particular time
const cors = require("cors");

const app = express();

app.use(helmet()); //When your server sends a response, Helmet adds security-related headers and protect from common browser-based attacks. not secure entire app like weak password, bad authentictaion , SQL injection 
//some seruity of helmet that automatic on when web request sent X-Content-Type-Options, X-Frame-Options, Content-Security-Policy
app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json()); // server json read kar sakta hai

const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100
 });

app.use("/api", apiLimiter);
