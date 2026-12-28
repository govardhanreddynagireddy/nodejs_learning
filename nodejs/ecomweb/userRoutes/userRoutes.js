const express = require('express')

const router = express.Router()
    


router.get('/',(req,res)=>{
     res.send("Welcome to Home Page")
})
router.get('/about',(req,res)=>{
     console.log("Updated about route")
     res.send("About kudweiwePage")
})

module.exports = router