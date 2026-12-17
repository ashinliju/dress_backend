const express = require('express')

const userController=require('../Controller/userController')
const userMiddleware=require('../middleware/userMiddleware')

const userRoute=express.Router()

userRoute.post('/api/register',userController.registerUser)
userRoute.post('/api/login',userController.loginUser)

module.exports=userRoute