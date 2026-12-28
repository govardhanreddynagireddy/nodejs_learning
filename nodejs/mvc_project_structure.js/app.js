const express=require("express")
const app = express()
const cors =require("cors")
const bcrypt = require("bcrypt")
const authRoutes = require("./routes/authRoutes")
app.use(cors())

app.use(express.json())

const mangoose = require("mongoose")
mangoose.connect("mongodb://localhost:27017/ssahi")
.then(()=>{
    console.log("connected to database");
    console.log("Database:",mangoose.connection.name);  
}).catch((err)=>{
    console.log("error connecting to database",err);
})


app.use(authRoutes)
app.listen(3000,()=>{
    console.log("server is running on port 3000")
} )

