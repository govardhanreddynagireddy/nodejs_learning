const express=require('express');
const app=express();

app.get('/',(req,res)=>{
    return res.send("Home Page")
     res.send("Welcome to Home Page")
})

app.get('/about',(req,res)=>{
    return res.send("About Page")
})
app.get('/contact',(req,res)=>{
    return res.send("Contact Page")
})
app.get('/users',(req,res)=>{
    return res.send("Users Page")
})  

app.post('/signup',(req,res)=>{
    console.log("data inserted")
    res.send("Signup Page data inserted")
})

app.listen(3000,()=>{
    console.log("Server is running on port 3000")
})