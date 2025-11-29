const Contact = require("../models/contact-model");

const contactForm = async (req,res) => {
  try{
      const response = req.body;
      await Contact.create(response);
      return res.status(200).json({
          message:"Message Send Success"   
      })
  }catch(error){
    console.log(error);
    next(error)
  }
}

module.exports = contactForm