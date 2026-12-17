const mongoose = require('mongoose')

const collectionSchema = mongoose.Schema({

dressName: {
        type: String,
        required: true,
        trim: true
    },

    category: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    price: {
        type: Number,
        required: true
    },

    discountPrice: {
        type: Number,
        default: 0
    },

    size: {
        type: String,
        required: true
    },

    color: {
        type: String,
        required: true
    },

    brand: {
        type: String
    },

    stock: {
        type: Number,
        required: true,
        default: 0
    },

    image: {
        type: String,
        required: true
    }

})
module.exports=mongoose.model('collection',collectionSchema)