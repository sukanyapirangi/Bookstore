const express = require('express');
const {getAllBooks,getSinglebookByID,addNewBook,UpdateBook,DeleteBookByID}= require('../controlers/book-controller')

const router = express.Router()

router.get('/get',getAllBooks);
router.get('/get/:id',getSinglebookByID);
router.post('/add',addNewBook);
router.put('/update/:id',UpdateBook)
router.delete('/delete/:id',DeleteBookByID)


module.exports =router;