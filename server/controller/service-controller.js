const services = require('../models/services-model');

const serviceController =async (req,res,next) =>{
   try{
        const response = await services.find();
        
        if(!response){
            return res.status(404).json({message:"No Service Found"})
        }
        res.status(200).json({response})
   }catch(error){
    console.log(error);
    next(error);
   }
}

module.exports = serviceController;