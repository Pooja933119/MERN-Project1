require('dotenv').config();
const mongoose = require("mongoose");
const URL = process.env.MONGODB_URI;

const connectdb = async () =>{
    try{
      await mongoose.connect(URL);
     // console.log("Connection Success");
    }catch(error){
       // console.log("Connection Fail")
        process.exit(0);
    }
}

module.exports = connectdb;