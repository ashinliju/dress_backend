const express = require('express')

const collectionController = require('../Controller/collectonController')
const userMiddleware=require('../middleware/userMiddleware')
const multerMiddleware=require('../middleware/multerMiddleware')

const userRoute=express.Router()


userRoute.get('/api/getcollections',userMiddleware,collectionController.getCollections);

module.exports=userRoute