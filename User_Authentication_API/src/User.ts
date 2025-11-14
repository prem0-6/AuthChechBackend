import mongoose ,{Document,model} from "mongoose";

interface IUser extends Document{
    username:string,
    hashedpassword:string,
}
const UserSchema = new mongoose.Schema<IUser>({
    username:{
        type:String,
        required:true,
        unique:true
    },
    hashedpassword:{
        type:String,
        required:true
    }
});
const User = model<IUser>('User',UserSchema);
export default User;