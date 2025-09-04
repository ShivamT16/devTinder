const express = require('express');
const {connectDB} = require('./config/database')
// const { auth } = require('./middlewares/auth');
const User = require('./models/user');

const app = express();

app.post("/signup", async (req,res) => {
    const userObject = {
    firstName: "Hello",
    lastName: "world",
    age: 12,
    gender: "None",
    email: "hello@world.com",
    password: "jabbaDabba"
    }
    const user = new User(userObject)

    try {
        await user.save()
        res.status(200).send("User created successfully")
    } catch (error) {
        res.status(401).send("Erro creating user", error)
    }
    
})

connectDB()
.then(() => {
    console.log('Database connection established.');
    app.listen(4000, () => {
        console.log('Server is running on port 4000')
    })
})
.catch((err) => {
    console.log("Error while connecting to database", err)
})

