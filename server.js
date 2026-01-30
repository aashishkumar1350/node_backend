// Starting the server

const app = require ('./src/app');
const connectDB = require('./src/db/db');
const userModel = require('./src/models/user.model');
const mongoose = require('mongoose');

connectDB();

async function createUser(){
    await userModel.create({
        fullName: "Ashish Parjapati",
        email: "aashish@gmail.com",
        password: "ashish1234"
    })
}

app.get("/", (req, res) =>{
    res.send("Hello world")
})

app.listen(3000, () =>{
    console.log(`server start at 3000`)
})