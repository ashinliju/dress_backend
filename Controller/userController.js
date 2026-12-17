const User=require('../model/userSchema')
const bcrypt = require('bcryptjs');
const jwt=require('jsonwebtoken')

exports.registerUser=async(req,res)=>{
    const {username,email,password}=req.body

    try{
        const existingUser=await User.findOne({email})

        if(existingUser){
            res.status(409).json({message:"user already exists!"})

        }else{
            const encryptedPassword=await bcrypt.hash(password,10)
            const newUser=await User.create({username,email,password:encryptedPassword})
            res.status(201).json({message:"registers successfully",newUser})

        }
    }
     catch(err){
            res.status(500).json({message:"server Error!",err})
        }
}

exports.loginUser=async(req,res)=>{
 const { email, password } = req.body

    try {
        const existingUser = await User.findOne({ email })
        if (existingUser) {
            const comparePassword = await bcrypt.compare(password, existingUser.password)
            if (comparePassword) {
                const token = jwt.sign({ userMail: existingUser.email, role: existingUser.role }, process.env.jwtkey)
                console.log(token);

                res.status(201).json({ message: "Login succefully", existingUser, token })

            } else {
                res.status(409).json({ message: "incorrect password" })

            }
        } else {
            res.status(410).json({ message: "user not found" })

        }
    }
    catch(err){
        res.status(500).json({message:"server Error!",err})
    }
}