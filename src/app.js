const express = require('express')

const app = express();

app.use("/status", (req, res) => {
    res.send('Hello project saved');
})

app.get("/", (req, res) => {
    res.send('Hello project started');
})

app.listen(4000, () => {
    console.log('success')
})