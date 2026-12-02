require('dotenv').config()
const express = require('express');
const mongoose = require('mongoose');
const app = express()
const port = 5000





mongoose.connect(`mongodb+srv://${process.env.DB_USERNAME}:${process.env.DB_PASSWORD}@cluster0.3bx0103.mongodb.net/${process.env.DB_NAME}?compressors=zlib`)
  .then(() => console.log('Database Connected!'));



app.use(express.json())

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.post('/registration', (req, res) => {
    let {username,email,password}=req.body
    if(!username && !email && !password){
        res.send({error:"invalid info"})

    }else{

    }
  
  
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
