const mongoose = require('mongoose');


const ConnectToDB = async()=>{
    try{
        await mongoose.connect('mongodb+srv://sukanyapirangi18_db_user:aycq0TpAXnu4s1zE@cluster0.mxnovid.mongodb.net/');
        console.log('mongoDB connected successfully');
    }catch(e){
        console.log('MongoDb connection failed',e);
        process.exit(1)
    }
   
};
module.exports = ConnectToDB;
