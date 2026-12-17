
require('dotenv').config();

require('./config/db');

const express = require("express");
const cors = require('cors');
const path = require("path");

const userRouter = require('./Router/userRoute');
const collectionRouter = require('./Router/collectionRouter');
const adminRouter = require('./Router/adminRoute');

const server = express();

server.use(express.json());
server.use(cors({
    origin: [
        "http://localhost:5173",
        "https://YOUR-VERCEL-DOMAIN.vercel.app"
    ],
    credentials: true
}));

server.use("/uploads", express.static(path.join(__dirname, "uploads")));

server.use(userRouter);
server.use(collectionRouter);
server.use(adminRouter);

server.get("/", (req, res) => {
    res.send("Welcome to dressingstore Backend");
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
