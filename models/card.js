const mongoose = require('mongoose')

const cardSchema = new mongoose.Schema({
    name: String,
    image: String,
    packages: [
        {
            Name:{type:String,required:true},
            price:{type:Number,min:0,required:true},
            quantity:{type:Number,min:0,required:true}
        }
    ],
}, { timestamps: true })

const Card = mongoose.model('Card', cardSchema)

module.exports = Card