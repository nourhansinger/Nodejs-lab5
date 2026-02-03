import userModel from "../../Database/Models/user.model.js"
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import sendEmail from "../../Email/email.js";


const signup = async (req, res, next) => {
    try {
        let email = req.body.email;
        let isfounded = await userModel.findOne({ email: email });

        if (isfounded) {
            const error = new Error("Email already exists");
            error.statusCode = 409;
            return next(error);
        } else {
            let password = req.body.password;
            password = bcrypt.hashSync(password, 10);
            req.body.password = password;
            let newUser = await userModel.insertMany(req.body);

            sendEmail(req.body.email);
            res.status(201).json({ message: "User created successfully", data: newUser });
        }
    } catch (error) {
        next(error);
    }
}


export const confirmAccount = async (req,res) => {
    jwt.verify(req.params.email, "myEmail", async(err, decode)=> {
        if(err){
            return res.status(401).json({message: "invalid token"})
        }
        await userModel.findOneAndUpdate({email: decode}, {isConfirmed: true})
        res.status(200).json({message: "Your email is confirmed"})
    })
}

const login = async(req, res) => {
   let email = req.body.email;
   let isfounded = await userModel.findOne({email : email})

   if(isfounded)
    {
        let password = req.body.password;
        let samePassword = bcrypt.compareSync(password,isfounded.password);
        if(samePassword)
        {   
            let token = jwt.sign({_id: isfounded.id,name: isfounded.name }, "labfive")
            res.status(200).json({message: "Hello in our app", data: isfounded, token: token})
        }
        else
        {
           res.status(401).json({message:"invalid email or password"})
        }
    }
    
   else
    {
        return res.status(404).json({message:"User not found. sign up"});
    } 

}

export { signup  , login}