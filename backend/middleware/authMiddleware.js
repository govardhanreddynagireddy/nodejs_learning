const jwt=require('jsonwebtoken');
const dotenv=require('dotenv');
dotenv.config();

const authMiddleware=(req,res,next)=>{
    console.log("Middleware executed!");

    const token=req.headers.authorization;

    if(!token)
        return res.status(401).send("Unauthorized request");

    try{
        const decoded=jwt.verify(
            token,
            process.env.JWT_SECRET
        );


        req.user=decoded;  // Store decoded information

        next();            // Continue to route

    }
    catch(err){
        return res.status(401).send("Unauthorized");
    }
};

module.exports=authMiddleware;