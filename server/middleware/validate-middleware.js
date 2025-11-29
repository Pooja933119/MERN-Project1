
const validate = (schema) => async (req,res,next) => {
   try{
        const parseBody = await schema.parsAsync(req.body);
        req.body = parseBody;
        next()
   }catch(err){
       const status = 422;
       const message = err.error[0].message;
       const error = {
          status,
          message
       }
      //res.status(400).json({message:error.errors.message}) 
      next(error);
   }
}

module.exports = validate;