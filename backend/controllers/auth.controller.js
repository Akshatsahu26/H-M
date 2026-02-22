import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import {UserModel} from "../models/user.model.js";

export const registerController = async (req, res)=>{
    
    try {
        let {username , email, mobile, password} = req.body;

        if(!username || !email || !mobile || !password){
            return res.status(401).json({
                message: "All fields are required",
            });
        }

        let hassPass = await bcrypt.hash(password, 10);

        let newuser = await UserModel.create({
            username,
            email,
            mobile,
            password: hassPass,
        });

        if(!newuser){
            return res.status(401).json({
                message: "Something went wrong",
                error,
            })
        }

        let token = jwt.sign({id: newuser._id}, process.env.jwt_secret_key, {
            expiresIn: "1h",
        });

        res.cookie("token", token, {
            httpOnly: true,
        });
        
        return res.status(201).json({
            message: "User registered",
            user: newuser,
        })
    } catch (error) {
        return res.status(500).json({
            message: "Internal server error",
            error,
        })
    }
}

export const loginController = async (req, res)=>{
    try {
        //1. getting data 
        let{email , password} = req.body;

        if(!email || !password){
            return res.status(400).json({
                message: "Email and password are required",
            })
        }

        //2. Find user exist

        let user = await UserModel.findOne({
            email,
        })

        if(!user){
            return res.status(404).json({
                message:" User not found",
            })
        }

        //3. verify password (compare pass)
        let comparePass = await bcrypt.compare(password, user.password);

        if(!comparePass){
            return res.status(403).json({
                message: "Invalide credentials",
            })
        }
        //4. genration of token 
        let token = jwt.sign(({ id: user._id}), process.env.jwt_secret_key, {
            expiresIn: "1h",
        })

        //5. save in cookies
        res.cookie("token", token,{
            httpOnly: true,
        })

        //6. response
        return res.status(200).json({
            message: "user logged in",
            user,
        })
    } catch (error) {
        return res.status(500).json({
            message: "Internal server error",
            error,
        })
    }
}

export const logoutController = async(req, res)=>{
    try {
        let {user_id}=  req.body;

        if(!user_id){
            return res.status(404).json({
                message: "Id not found",
            })
        }
            res.clearCookie("token");

            
            return res.status(200).json({
                message: "user logged out "
            })
    } catch (error) {
        console.log("error in logout", error);
        return res.status(500).json({
            message: "Internal server error",
            error: error, 
        });
    }
}