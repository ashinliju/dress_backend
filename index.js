
require('dotenv').config();

require('./config/db');

const express = require("express");
const cors = require('cors');

const userRouter=require('./Router/userRoute')
const collectionRouter=require('./Router/collectionRouter')
const adminRouter=require('./Router/adminRoute')
const server = express();

server.use(express.json());
server.use(cors())
const path = require("path");

server.use("/uploads", express.static(path.join(__dirname, "uploads")));
server.use(userRouter)
server.use(collectionRouter)
server.use(adminRouter)

server.get("/", (req, res) => {
    res.send("Welcome to dressingstore Backend");
});

const PORT = 3000;

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
