const express = require('express')
const path = require("path")
const api = express()
const ejs = require('ejs')
const {MongoClient}= require('mongodb')
const dotenv = require('dotenv')
dotenv.config()
const nodemon = require('nodemon')
const url = process.env.DATABASE_URL
//mongodb+srv://admin:admin@cluster0.vml0npv.mongodb.net/?appName=Cluster0
const ObjectId = require('mongodb').ObjectId

const client = new MongoClient(url)
let collection
let collectionwifi 

api.set('view engine', 'ejs')
api.use(express.urlencoded({extended:true}))
api.use(express.static(path.join(__dirname, "public")))
api.get('/index',(req,res)=>{
    res.render('index.ejs')
})
api.get('/indexwifi',(req,res)=>{
    res.render('indexwifi.ejs')
})
// read
api.get('/show', async(req,res)=>{
    const emailseguro = await collection.find().toArray()
    res.render('show.ejs', {emailseguro})
})

api.get('/showwifi', async(req,res)=>{
    const redes = await collectionwifi.find().toArray()
    res.render('showwifi.ejs', {redes})
})
// cria o novo usuário
api.post('/show', async(req,res)=>{
    await collection.insertOne({
        name: req.body.name,
        surname: req.body.surname,
        email: req.body.email
    })
    res.redirect('/show')
})
api.post('/showwifi', async(req,res)=>{
    await collectionwifi.insertOne({
        rede: req.body.rede,
        senha: req.body.senha
    })
    res.redirect('/showwifi')
})
api.post('/edit/:id', async(req,res)=>{
    await collection.updateOne({_id: new ObjectId(req.params.id)},
{$set:{
    name: req.body.name,
    surname: req.body.surname,
    email: req.body.email
}})
res.redirect('/show')
})
api.get('/edit/:id', async (req,res)=>{
    const emailseguro= await collection.find({_id: new ObjectId(req.params.id)}).toArray()
    res.render('edit.ejs', {emailseguro})

})
api.get('/delete/:id', async(req,res)=>{
    await collection.deleteOne({_id: new ObjectId(req.params.id)})
    res.redirect('/show')
})
api.get('/deletewifi/:id', async(req,res)=>{
    await collectionwifi.deleteOne({_id: new ObjectId(req.params.id)})
    res.redirect('/showwifi')
})

async function iniciar(){
    await client.connect()
    const db = client.db('pessoa')
    collection = db.collection('emailseguro')
    collectionwifi = db.collection('redes')

    console.log("conectado com   mongodb")
    api.listen(3000, function(){
    console.log("O nosso servidor esta na porta 3000!")
})
}

api.get('/',(req,res) =>{
    res.render("home.ejs")
})

iniciar().catch(function(erro){
    console.error("erro ao iniciar a alicação"+erro)
})
