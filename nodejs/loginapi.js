const express=require("express")
const app=express()
const cors=require("cors")
app.use(cors())
const mongoose = require("mongoose")
mongoose.connect("mongodb://localhost:27017/ssahi")
.then(()=>{
    console.log("connected to database")
}).catch((err)=>{
    console.log("error connecting to database",err)
})
app.use(express.json())

const signUpSchema=new mongoose.Schema({
    username:{
        type : String,
        required : true,
    },
    password:{
        type : String,
        required : true,
    }
})
const User=mongoose.model('User',signUpSchema)

app.post('/login',async(req,res)=>{
       const {username,password}=await req.body
        const user = await User.findOne({username})
        if(!user){
           return res.send("User not found")
        }
        if(password!==user.password){
            return res.send("Invalid credentials")
        }
        res.send(user)
    })
 
app.listen
(3000,()=>{
    console.log("server is running on port 3000")
 })
