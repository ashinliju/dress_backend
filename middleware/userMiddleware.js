const jwt=require('jsonwebtoken')

const userMiddleware=(req,res,next)=>{
    const token=req.headers['authorization'].slice(7)
    console.log(token);

    if(token){
        try{
    console.log("Inside try");

    req.user = jwt.verify(token, process.env.jwtKey);

    console.log(req.user);
    next()
        }
        catch(err){
            res.status(400).json({message:'token showing',err})
        }
    }else{
        res.status(401).json({message:'unauthorization access'})
    }
    
}
module.exports=userMiddleware