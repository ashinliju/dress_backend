const jwt=require('jsonwebtoken')

const adminMiddleware=(req,res,next)=>{
    const authorization=req.headers['authorization']
    const token=authorization?.startsWith('Bearer ') ? authorization.slice(7) : null

    if(token){
        try {
            console.log("Inside try");

            const secret = process.env.jwtkey || process.env.jwtKey
            const jwtverify=jwt.verify(token,secret)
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