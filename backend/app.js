const dotenv = require('dotenv')
dotenv.config()

const authMiddleware = require('./middleware/authMiddleware')

const adminMiddleWare = require('./middleware/adminMiddleWare')

const express = require('express')
const app = express()
const jwt = require('jsonwebtoken')
const cors = require('cors')
const bcrypt = require('bcrypt')
const mongoose = require('mongoose')
app.use(express.json())
app.use(cors())

mongoose.connect(process.env.MONGODB_URL)
.then(()=>{
    console.log("mongodb connected")
}).catch((err)=>{
    console.log("data base not connrectd",err)
})

const UserSchema = new mongoose.Schema({
    username:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    },
    role:{
        type:String,
        default:"user"
    }
})

const User = mongoose.model("user",UserSchema)

app.post('/signup',async (req,res)=>{
    const {username,password,role} = await req.body
    
    const HashedPassword= await bcrypt.hash(password,10)
    
    await User.create({
        username:username,
        password:HashedPassword,
        role:role || "user"
    })
    res.send("succesfully created")
    
    
})

app.post('/login', async (req,res)=>{
    const {username,password} = await req.body
    const user = await User.findOne({username})

    if(!user)
    {
        return res.send({message:"User not found"})
    }
    const isMatch= await bcrypt.compare(password,user.password)
    if(!isMatch)
        return res.send("incorrect password")

    const token = jwt.sign({
        username:user.username,
        role:user.role
    },
    process.env.JWT_SECRET
)

    res.send({
        message:"Login successfull",
        token
    })
})

app.get('/profile',authMiddleware,(req,res)=>{
    res.send("profile data fetched")  
})

app.get('/dashboard',authMiddleware,(req,res)=>{
    res.send("dashboard fetched")
})


app.get("/admin",
    authMiddleware,
    adminMiddleWare,
    async(req,res)=>{
    const user = await User.find()
    res.json(user)
})

app.delete("/admin/:id",
    authMiddleware,
    adminMiddleWare,
    async(req,res)=>{
    await User.findByIdAndDelete(req.params.id);
    res.send("user deleted")
})

app.listen(process.env.PORT,()=>{
    console.log("server connected sucessfully")
})