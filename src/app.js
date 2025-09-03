const express = require('express');
const { auth } = require('./middlewares/auth');

const app = express();

app.use("/users", auth)

app.get("/users/one", (req, res, next) => {
    res.send("Users fetched succesfully")
})

app.get("/users/two", auth, (req, res, next) => {
    res.send("Users fetched succesfullyyy")
})

app.listen(4000, () => {
    console.log('Server is running on port 4000')
})