const express = require('express')
const app = express()
var cors = require('cors')
const dotenv = require('dotenv')
dotenv.config()
const { MongoClient } = require('mongodb');
const bodyParser = require('body-parser')

app.use(cors())

const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

const dbName = 'PassApnePass';
const port = 3000
app.use(bodyParser.json())

client.connect();

app.get('/', async(req, res) => {
    const db = client.db(dbName);
    const collection = db.collection('passwords');
    const findResult = await collection.find({}).toArray();
    res.json(findResult)
})

app.post('/', async(req, res) => {
    const password = req.body
    const db = client.db(dbName);
    const collection = db.collection('passwords');
    const findResult = await collection.insertOne(password);
    res.json({success:true, result: findResult})
})

app.delete('/', async(req, res) => {
    const password = req.body
    const db = client.db(dbName);
    const collection = db.collection('passwords');
    const findResult = await collection.deleteOne(password);
    res.json({success:true, result: findResult})
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})