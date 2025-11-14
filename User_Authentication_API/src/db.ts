import mongoose from "mongoose";
const MONGO_URL :string = "mongodb+srv://premraobusiness06_db_user:1Bm21ec%40108@cluster0.jcltr98.mongodb.net/user-db";
const connectDB = async():Promise<void>=>{
    try{
        await mongoose.connect(MONGO_URL)
        console.log("MongoDbConnection Succesfull");
    }
    catch(error){
        console.error("Connection Failed");
    }

}
export default connectDB;