const jwt=require('jsonwebtoken')

const userMiddleware=(req,res,next)=>{
    const authorization=req.headers['authorization']
    const token=authorization?.startsWith('Bearer ') ? authorization.slice(7) : null

    if(token){
        try{
    console.log("Inside try");

    req.user = jwt.verify(token, process.env.jwtkey);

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