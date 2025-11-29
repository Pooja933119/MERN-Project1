const User = require('../models/user-model');
const bcrypt = require("bcryptjs");

const home = async (req,res) =>{
   try{
       res.status(200).send("Welcome to home")
   }catch(error){
      //next(error)
   }
}

const register = async (req,res) =>{
  try{

    const { username,email,phone,password } = req.body;

    const userExist =await User.findOne({email});
    if(userExist){
      return res.status(400).json({message:"email already exists"});
    }

    const hash_password = await bcrypt.hash(password,10); 

    const userCreated = await User.create({username,email,phone,password:hash_password });
    res.status(200).json({ 
      message:"Registration Success",
      token:await userCreated.generateToken(),
      userId:userCreated._id.toString()
    })

  }catch(error){
    console.log(error)
    next(error)
   // res.status(500).json({message:"Internal Server Error"})
  }
}

const login =async (req,res) =>{
    try{
      const { email, password} = req.body;
      const userExist = await User.findOne({ email });
      //console.log(userExist); 

      if(!userExist){
         return res.status(404).json({message:"Invalid Credentials"})
      }

      //const isPasswordValid  = await bcrypt.compare(password,userExist.password);
       const isPasswordValid = await userExist.comparePassword(password);
      if(isPasswordValid){
        res.status(200).json({
          message:"Login Success",
          token: await userExist.generateToken(),
          userId:userExist._id.toString()
        })
      }else{
        res.status(401).json({message:"Invalid Email or Password"})
      }

    }catch(error){
      console.log(error)
      // res.status(500).json({message:"Internal Server Error"})
       next(error)
    }
}

const user =async (req,res) =>{
    try{
        const userData = req.user;
        res.status(200).json({userData})
    }catch(error){
      console.log(error)
      next(error);
    }
}


module.exports = {home,register,login,user}