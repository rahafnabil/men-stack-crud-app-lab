//**initialization code 
//
const express = require('express')
const app = express()
//
const dotenv = require('dotenv')
dotenv.config()
//
const mongoose = require('mongoose')
//
const morgan = require('morgan')
//
const methodOverride = require('method-override')
//
const Card = require('./models/card')
// 

//database connection 
mongoose.connect(process.env.MONGODB_URI)
mongoose.connection.on('connected',()=>{
    console.log(`connected to MongoDB ${mongoose.connection.name} 😎`)
})
//
//defining the features used by the app
app.use(morgan('dev'))//for method type and status etc info after using crud
app.use(express.urlencoded({extanded: false}))//for parsing jsons from form
app.use(express.static('public'))//serve static files from public(by name)
app.use(methodOverride('_method'))//defining the keyword we are going to use to override the method 
///////////////////

//routes
app.get(('/'),(req,res)=>{
    res.render('home.ejs')
})
app.get(('/cards/new'),(req,res)=>{
    res.render('cards/new.ejs')
})



























app.listen(3000,()=>{
    console.log('listening on port 3000')
})