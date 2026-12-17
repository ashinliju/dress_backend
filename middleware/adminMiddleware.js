const jwt=require('jsonwebtoken')

const adminMiddleware=(req,res,next)=>{
    const token=req.headers['authorization'].slice(7)
    console.log(token);

    if(token){
        try {
            console.log("Inside try");

            const jwtverify=jwt.verify(token,process.env.jwtKey)
            console.log(jwtverify);
            // req.payload=jwtverify.userMail
            req.role=jwtverify.role
            if(req.role=="admin"){
                next()

            } else {
                res.status(401).json({ message: 'unauthorization access' })

            }
        }
        catch(err){
            res.status(400).json({message:'token showing',err})
        }
    }else{
        res.status(401).json({message:'unauthorization access'})
    }
    
}
module.exports=adminMiddleware