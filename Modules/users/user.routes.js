import mongoose from "mongoose";
import express from 'express';
import { signup , login , confirmAccount} from "./user.controller.js";
import  { validationMiddlewareuser }from "../../Middleware/validationMiddleware.js";


const userRouter = express.Router();

userRouter.post("/signup",validationMiddlewareuser,signup);
userRouter.post("/login",validationMiddlewareuser,login);
userRouter.get("/confirm/:email",confirmAccount);

export default userRouter;