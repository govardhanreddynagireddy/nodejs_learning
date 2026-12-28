const express = require("express")
const app = express()
const cors = require("cors")
app.use(cors())

const bcrypt = require("bcrypt")

const mongoose = require("mongoose")

mongoose.connect("mongodb://localhost:27017/ssahi")
.then(() => {
    console.log("connected to database");
    console.log("Database:", mongoose.connection.name);
    console.log("Collection:", User.collection.name);
}).catch((err) => {
    console.log("error connecting to database", err);
})

app.use(express.json())

const signupSchema = new mongoose.Schema({
    username:{
        type: String,
        required: true,
    },
    password:{
        type:String,
        required:true,
    }
})
const User = mongoose.model('User', signupSchema)

app.post('/signup',async(req,res)=>{
const hashedPassword = await bcrypt.hash(req.body.password,10)
 const user = await User.create({
    "username": req.body.username,
    "password": hashedPassword
  
 }
 )
res.send(user)

})
app.post('/login',async(req,res)=>{
    const {username,password} = req.body
    const HashedPassword = await bcrypt.hash(password,10)
    const user = await User.findOne({username})
    if(!user){
        res.send("User not found")
    }
    const isMatch = await bcrypt.compare(password,user.password)
    if(!isMatch){
        res.send("Invalid credentials")
    }
    else{
        res.send("Login successful")
    }
})

app.listen(3000,()=>{
    console.log("server is running on port 3000")
})
