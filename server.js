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
const Cards = require('./models/cards')
// 

//database connection 
mongoose.connect(process.env.MONGODB_URI)
mongoose.connection.on('connected',()=>{
    console.log(`connected to MongoDB ${mongoose.connection.name} 😎`)
})
//
//defining the features used by the app
app.use(morgan('dev'))//for method type and status etc info after using crud
app.use(express.urlencoded({extanded: true}))//for parsing jsons from form
app.use(express.static('public'))//serve static files from public(by name)
app.use(methodOverride('_method'))//defining the keyword we are going to use to override the method 
///////////////////

//routes
app.get(('/'),(req,res)=>{
    res.render('home.ejs')
})
app.get(('/cards'),async(req,res)=>{
    const allcards= await Cards.find({})
    console.log(allcards)
    res.render('cards/index.ejs',{
        cards:allcards
    })
})

app.get(('/cards/new'),(req,res)=>{
    res.render('cards/new.ejs')
})

app.get(('/cards/:cardId/edit'),async(req,res)=>{
    const card= await Cards.findById(req.params.cardId)
    res.render('cards/edit.ejs',{
        card:card
    })
})

app.get(('/cards/:cardId'),async(req,res)=>{
    const card= await Cards.findById(req.params.cardId)
    console.log('req.params: ', req.params.cardId)
    console.log('foundcard: ', card)
    res.render('cards/show.ejs',{
        card:card
    })
})
app.delete(('/cards/:cardId'),async (req,res)=>{
    const cardid= req.params.cardId
    await Cards.findByIdAndDelete(cardid)
    res.redirect('/cards')
})

app.post('/cards', async (req, res) => {
    const packages = []

    let index = 0

    while (req.body[`packages[${index}][Name]`] !== undefined) {
        packages.push({
            Name: req.body[`packages[${index}][Name]`],
            price: Number(req.body[`packages[${index}][price]`]),
            quantity: Number(req.body[`packages[${index}][quantity]`])
        })

        index++
    }
    const newCard = await Cards.create({
        name: req.body.name,
        image: req.body.image,
        packages: packages
    })

    console.log(newCard)
    res.redirect('/')
})

app.put('/cards/:cardId', async (req, res) => {
    const packages = []

    let index = 0

    while (req.body[`packages[${index}][Name]`] !== undefined) {
        packages.push({
            Name: req.body[`packages[${index}][Name]`],
            price: Number(req.body[`packages[${index}][price]`]),
            quantity: Number(req.body[`packages[${index}][quantity]`])
        })

        index++
    }

    const updatedCard = await Cards.findByIdAndUpdate(
        req.params.cardId,
        {
            name: req.body.name,
            image: req.body.image,
            packages: packages
        }
    )

    console.log(updatedCard)

    res.redirect(`/cards/${req.params.cardId}`)
})

























app.listen(3000,()=>{
    console.log('listening on port 3000')
})