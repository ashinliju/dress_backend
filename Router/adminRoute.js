const express = require('express')

const adminController = require('../Controller/adminControlleer')
const adminMiddleware=require('../middleware/adminMiddleware')
const multerMiddleware=require('../middleware/multerMiddleware')

const adminRoute=express.Router()


adminRoute.post('/api/admin/add',adminMiddleware,multerMiddleware.single('image'),adminController.addCollection);


module.exports=adminRoute