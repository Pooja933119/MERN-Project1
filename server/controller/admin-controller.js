const User = require('../models/user-model');
const Contact = require('../models/contact-model');

const getAllUsers =async (req,res,next) =>{
    try{
          const users =await User.find({},{password:0});
          console.log(users);
          if(!users || users.length === 0){
            return res.status(404).json({message:"No Users Found"})
          }
         return res.status(200).json(users)
    }catch(error){
        console.log(error);
    }
}

const deleteUser =async (req,res)=>{
 try{
      const id = req.params.id;
      await User.deleteOne({_id:id});
      return res.status(200).json({message:"User Deleted Successfully"}) 
 }catch(error){
  next(error)
 }
}

const deleteContact = async(req,res)=>{
  try{
    const id = req.params.id;
    await Contact.deleteOne({_id:id});
    return res.status(200).json({message:"Contact Deleted Successfully"})
  }catch(error){
    next(error);
  }
}

const getUserById = async (req,res) =>{
  try{
       const id = req.params.id;
       const data =  await User.findOne({_id:id},{password:0})
       return res.status(200).json(data);
  }catch(error){
    next(error);
  }
}

const updateUser =async (req,res) =>{
  try{
       const id = req.params.id;
       const updatedData = req.body;
       const data = await User.updateOne({_id:id},{$set:updatedData});
      return res.status(200).json(data);
  }catch(error){
    next(error);
  }
}

const getAllContacts =async (req,res,next) =>{
    try{
        const contact = await Contact.find();
        if(!contact && contact.length === 0){
           return res.status(404).json({message:"No Contact Found"})
        }  
       return res.status(200).json(contact)
    }catch(error){
      console.log(error);
    }
}
module.exports = {getAllUsers,getAllContacts,deleteUser,
                  getUserById,updateUser,deleteContact};

