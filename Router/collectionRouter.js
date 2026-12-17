const express = require('express')

const collectionController = require('../Controller/collectonController')

const userRoute=express.Router()

userRoute.get('/api/getcollections', collectionController.getCollections);

module.exports=userRoute