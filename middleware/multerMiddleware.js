
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const uploadsDirectory = path.join(__dirname, '..', 'uploads');
fs.mkdirSync(uploadsDirectory, { recursive: true });

// Storage configuration
const storage=multer.diskStorage({
    destination:(req,file,callback)=>{
        callback(null, uploadsDirectory)
    },
    filename:(req,file,callback)=>{
        const safeName = path.basename(file.originalname).replace(/[^a-zA-Z0-9._-]/g, '-');
        callback(null,`IMG-${Date.now()}-${safeName}`)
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
