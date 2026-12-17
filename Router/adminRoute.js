const express = require('express')

const adminController = require('../Controller/adminControlleer')
const adminMiddleware=require('../middleware/adminMiddleware')
const multerMiddleware=require('../middleware/multerMiddleware')

const adminRoute=express.Router()


adminRoute.post(
    '/api/admin/add',
    adminMiddleware,
    (req, res, next) => {
        multerMiddleware.single('image')(req, res, (error) => {
            if (error) {
                return res.status(400).json({
                    message: error.message || 'Could not upload the product image.'
                });
            }
            next();
        });
    },
    adminController.addCollection
);


module.exports=adminRoute