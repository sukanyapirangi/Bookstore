require('dotenv').config()
const express = require('express');

const ConnectToDB = require("./database/db")
const router =require('./routes/book-routes')


const app = express();

app.use('/api/books',router);

const PORT = process.env.PORT || 3000;

ConnectToDB();

app.use(express.json());

app.listen(PORT,()=>{
    console.log('server running');
});