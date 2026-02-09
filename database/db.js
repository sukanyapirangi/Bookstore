const mongoose = require('mongoose');


const ConnectToDB = async()=>{
    try{
        await mongoose.connect('/');
        console.log('mongoDB connected successfully');
    }catch(e){
        console.log('MongoDb connection failed',e);
        process.exit(1)
    }
   
};
module.exports = ConnectToDB;
