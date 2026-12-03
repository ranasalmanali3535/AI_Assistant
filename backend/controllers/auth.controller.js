import { User } from "../models/user.model.js";
import bcrypt from 'bcryptjs'
import { genToken } from "../utils/genToken.js";

// SignUp Controller

export const signUp = async (req, res) => {
    try {
        const {name, email, password} = req.body;
        let user = await User.findOne({email})
        if(user){
            return res.status(400).json({
                message:"User already exist."
            })
        }
        if(password.length<6){
            return res.status(400).json({
                message:"Passowrd must be atleast 6 characters."
            })
        }
       

        const hashedPassword = await bcrypt.hash(password, 10)

        user = await User.create({
            name,
            email,
            password:hashedPassword,
           
        })

        const token = await genToken(user._id)
        res.cookie("token", token,{
            secure:false,
            sameSite: "strict",
            maxAge: 10*24*60*60*1000,
            httpOnly:true

        })
        
        return res.status(201).json(user)

    } catch (error) {
         return res.status(500).json({
            messagge: `Sign Up Error: ${error}`
        })
    }
}


//SignIn Controller


export const signIn = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({email})
        if(!user){
            return res.status(400).json({
                message:"User does not exist."
            })
        }
       

     const isMatch = await bcrypt.compare(password, user.password)
       if(!isMatch){
            return res.status(400).json({
                message:"Incorrect password."
            })
        }

        const token = await genToken(user._id)
        res.cookie("token", token,{
            secure:false,
            sameSite: "strict",
            maxAge: 10*24*60*60*1000,
            httpOnly:true

        })
        
        return res.status(200).json(user)

    } catch (error) {
         return res.status(500).json({
            messagge: `Sign In Error: ${error}`
        })
    }
}


//SignOut Controller


export const signOut = async (req, res) => {
    try {
        res.clearCookie("token")
         return req.status(400).json({
            message: "Log out successfully."
        })
    } catch (error) {
       console.log(`Log out error: ${error}`);
       
    }
}


