const express = require('express');
const app = express();
require('dotenv').config()
app.get("/app", (req, res) => {
    res.send("my first app")
})
app.get("/api", (req, res) => {
    res.send("my first app")
})
app.get("/data", (req, res) => {
    res.send("hello everyone i am satish khanal iam a devloper hari bol")
})

const PORT = process.env.PORT
app.listen(PORT, (req, res) => {
    console.log(`server is running in port ${PORT}`);
})