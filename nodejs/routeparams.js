const express=require('express');
const app=express();

app.get('/',(req,res)=>{
    return res.send("Home Page")
     res.send("Welcome to Home Page")
})

app.get('/about',(req,res)=>{
    return res.send("About Page")
})  

app.get('/profile/:username',(req,res)=>{
    console.log(req.params.username)
    res.send(`Profile Page of ${req.params.username}`)  
})

app.listen(3000,()=>{
    console.log("Server is running on port 3000")
}  )