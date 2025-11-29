const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const userSchema =new mongoose.Schema({
     username:{
        type:String,
        require:true
     },
     email:{
        type:String,
        require:true
     },
     phone:{
        type:String,
        require:true
     },
     password:{
        type:String,
        require:true
     },
     isAdmin:{
        type:Boolean,
        default:false
     }
})
userSchema.pre("save",async ()=>{
   // console.log("pre method : " + this);
});


userSchema.methods.generateToken = function(){
   try{
     return jwt.sign({
           userId:this._id.toString(),
           email:this.email,
           isAdmin:this.isAdmin
 
      },process.env.JWS_SECRET_KEY)
   }catch(error){
      console.log(error)
   }
}

userSchema.methods.comparePassword = function(password){
   return bcrypt.compare(password,this.password);
}

const User =new mongoose.model("User",userSchema);//collectionname,scehmaname

module.exports = User;