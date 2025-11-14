import express, { Express, Request, Response } from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import User from "./User";
import { Accesstoken, RefreshToken } from "./middleware";
const JWT_VERIFY = "premissigma";
const JWT_REFRESH = "heybrowassup";


const app: Express = express();
app.use(express.json());


app.post('/signup', async (req: Request, res: Response)=> {
  interface SignupBody {
    username: string;
    password: string;
  }

  const { username, password } = req.body as SignupBody;

  const findUser = await User.findOne({ username });
  if (findUser) {
    return res.json({ message: "User already exists" });
  }
  const hashedpassword = await bcrypt.hash(password,12);
  const newuser = new User ({username,hashedpassword});
  await newuser.save();
  res.json({message:"Signedup Succesfully"});
});
app.post('/login',async(req:Request,res:Response)=>{
    const{username,password} = req.body;
    const finduser = await User.findOne({username});
    if(!finduser){
        return res.json({message : "User not found"});
    }
    const hash = await  bcrypt.compare(password,finduser.hashedpassword);
    if(!hash){
        return res.json({message : "Wrong crenditials"});
    }
    const accesstoken = jwt.sign({username},JWT_VERIFY,{expiresIn:"15m"});
    const refreshtoken = jwt.sign({username},JWT_REFRESH,{expiresIn:"7d"});
    res.json({accesstoken,refreshtoken});

});
app.get('/info', Accesstoken, async (req: any, res: Response) => {
    return res.json({
        username: req.user.username,
        hashedpassword: req.user.hashedpassword
    });
});