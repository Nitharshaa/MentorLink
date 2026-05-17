import express from "express";
import { registerUser } from "../controllers/userController.js";

const userRouter = express.Router()

console.log("USER ROUTE LOADED");

userRouter.post("/register", registerUser)


export default userRouter