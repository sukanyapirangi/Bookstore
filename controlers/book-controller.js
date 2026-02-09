const Book = require('../models/Book')
const getAllBooks = async(req,res)=>{
    try{
        const allbooks= await Book.find({});
        if(allbooks?.length > 0){
            res.status(200).json({
                success : true,
                message : 'list of books fetched successfully',
                data : allbooks
            })

        }
    } catch (e) {
        console.error("ERROR 👉", e);
        res.status(400).json({
            success: false,
            message: e.message
        });
    }
}

const getSinglebookByID = async(req,res)=>{

}
const addNewBook = async (req, res) => {
  try {
    console.log("REQ BODY 👉", req.body); // 🔍 debug once

    const newlyCreatedBook = await Book.create(req.body);

    res.status(201).json({
      success: true,
      message: "Book created successfully",
      data: newlyCreatedBook
    });

  } catch (e) {
    console.error("ERROR 👉", e);

    res.status(400).json({
      success: false,
      message: e.message
    });
  }
};

const UpdateBook = async(req,res)=>{

}

const DeleteBookByID = async(req,res)=>{

}

module.exports = {getAllBooks,getSinglebookByID,addNewBook,UpdateBook,DeleteBookByID}



