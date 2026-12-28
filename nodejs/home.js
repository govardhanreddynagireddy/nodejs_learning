 const express=require('express');
 const app=express();
 const mongoose=require('mongoose');
 app.use(express.json())
 mongoose.connect('mongodb://localhost:27017/ssahi')
 .then(()=>{
      console.log("connected to database")
 }).catch((err)=>{
    console.log("error connecting to database",err)
 } )

 // schmea Design

 const userSchema=new mongoose.Schema({
   username:{
      type:String,
      required:true,
   },
   password:{
      type:String,
      required:true,
   }
})

const User=mongoose.model('User',userSchema)

app.post('/signup',async(req,res)=>{
   const user=await User.create(req.body)

   res.send(user)
})
 app.get('/',(req,res)=>{
    res.send("Hello World")
 }  )

 app.get('/users',async(req,res)=>{
   const users=await User.find()
   res.send(users)  }
 )
 app.get('/users/:id',async(req,res)=>{
      const user=await User.findOne(
         {
          "username":req.params.id  
   })
   res.send(user)
 })
app.put('/users/:id',async(req,res)=>{
      await User.updateOne({username:req.params.id},req.body)
      res.send("user updated successfully")
}
)
app.delete('/users/:id',async(req,res)=>{
      await User.deleteOne({username:req.params.id})
      res.send("user deleted successfully")
}
)
 app.listen
(3000,()=>{
    console.log("server is running on port 3000")
 })
