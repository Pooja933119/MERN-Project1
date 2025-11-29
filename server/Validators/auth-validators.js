const {z}  = require("zod");

const registerSchema = z.object({
    username: z.string({required_error : "Name is required"})
    .trim()
    .min(3,{message:"Name is required"})
    .max(255,{message:"Name not be more than 255 character"}),
    
    password: z.string({required_error : "Password is required"})
    .trim()
    .min(3,{message:"password is required"})
    .max(255,{message:"password not be more than 255 character"}),

    email: z.string({required_error : "email is required"})
    .trim()
    .min(3,{message:"email is required"})
    .max(255,{message:"email not be more than 255 character"}),

    phone: z.string({required_error : "phone is required"})
    .trim()
    .min(3,{message:"phone is required"})
    .max(255,{message:"phone not be more than 255 character"})
})

module.exports = registerSchema;