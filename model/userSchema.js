const mongoose = require('mongoose')

const userSchema=mongoose.Schema({
    username:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    picture:{
        type:String,
        default:''
    },
    bio:{
        type:String,
        default:''
    },
    role:{
        type:String,
        default:'user'
    },


})

module.exports=mongoose.model('User',userSchema)