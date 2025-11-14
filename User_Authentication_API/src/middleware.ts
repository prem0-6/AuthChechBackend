import User from "./User";
import jwt from "jsonwebtoken"
const JWT_VERIFY = "premissigma";
const JWT_REFRESH = "heybrowassup";
import express, { Express, Request, Response } from "express";

const Accesstoken = async(req:Request,res:Response,next:any)=>{
    try{
        const token = req.headers.authorization?.split(" ")[1];
        if(!token){
            return res.json({message:"Invaild Token"});
        }
        const verifyuser: any = jwt.verify(token, JWT_VERIFY);
        const IsUser = await User.findOne({username:verifyuser.username});
        if(!IsUser){
            return res.json({message : "Token authentication Failed"});
        }
        (req as any).user = IsUser;
        next();


    }catch(error){
        console.error("Something went wrong");
        return res.json({message : "something went wrong"});
    }

}

const RefreshToken = async (req: Request, res: Response, next: any) => {
    try {
        const token = req.cookies?.refreshToken;
        if (!token) {
            return res.json({ message: "Refresh token missing" });
        }

        const verifyuser: any = jwt.verify(token, JWT_REFRESH);
        const IsUser = await User.findOne({ username: verifyuser.username });
        if (!IsUser) {
            return res.json({ message: "Refresh token authentication failed" });
        }

        (req as any).user = IsUser;
        next();
    } catch (error) {
        console.error("Something went wrong in refresh middleware");
        return res.json({ message: "something went wrong" });
    }
}

export { Accesstoken, RefreshToken };
