const express=require('express');
const app=express();
const userRoutes = require('./userRoutes/userRoutes');

app.use(userRoutes);

app.get('/signin',(req,res)=>{
     res.send("Welcome to Signin Page")
})

app.get('/contact',(req,res)=>{
     res.send("Contact Page")
})  


app.listen(3000,()=>{
    console.log("Server is running on port 3000")
} )