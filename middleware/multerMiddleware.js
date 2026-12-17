
const multer = require('multer');
const path = require('path');

// Storage configuration
const storage=multer.diskStorage({
    destination:(req,file,callback)=>{
        callback(null,'./uploads')
    },
    filename:(req,file,callback)=>{
        callback(null,`IMG-${Date.now()}-${file.originalname}`)
    }
})

const fileFilter=(req,file,callback)=>{
    if(file.mimetype=='image/png' || file.mimetype=='image/jpg' ||file.mimetype=='image/jpeg'){
        callback(null,true)
    }else{
        // callback(null,false)
        return callback(new Error('accept only jpg,jpeg,png'))
    }
}

const multerMiddleware =multer({
    storage,fileFilter
})

module.exports = multerMiddleware;
