import postValidation from "../Validation/postValidation.js"
import userValidation from "../Validation/userValidation.js"
import commentValidation from "../Validation/commentValidation.js"

export const validationMiddlewareuser = (req,res, next) =>{
    const validation = userValidation.validate(req.body)
    if(validation.error){
        return res.status(422).json({message: validation.error.details[0].message})
    }
    next()
}



export const validationMiddlewarepost = (req,res, next) =>{
    const validation = postValidation.validate(req.body)
    if(validation.error){
        return res.status(422).json({message: validation.error.details[0].message})
    }
    next()
}



export const validationMiddlewarecomment = (req,res, next) =>{
    const validation = commentValidation.validate(req.body)
    if(validation.error){
        return res.status(422).json({message: validation.error.details[0].message})
    }
    next()
}