const express= require('express');
const cors= require('cors');
const app= express();
app.use(cors());
app.use(express.json());
app.use((res,req,next)=>{
    console.log("Middleware 1 is running")
    next()
})
app.use((res,req,next)=>{
    console.log("Middleware 2 is running")
    next()
})
app.use((res,req,next)=>{
    console.log("Middleware 3 is running")
    next()
})
app.post('/signup',(req,res)=>{
    console.log(req.body)
    res.send("Signup Page data inserted")
})

app.listen(3000,()=>{
    console.log("Server is running on port 3000")
}  )