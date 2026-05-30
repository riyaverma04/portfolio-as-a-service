
import mongoose from 'mongoose';

const userModelSchema = new mongoose.Schema({
    userName:{
        type: String,
        required:true,
        minLength:3,

    },
    email:{
        type: String,
        required:true,
        unique:true,
        match:/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/
    },
    password:{
        type: String,
        required:true,
        minLength:6     
    },
    forgotPasswordToken:String,
    forgotPasswordTokenExpiry:Date,
    verifyToken:String,
    verifyTokenExpiry:Date,

},{timestamps:true})


const User = mongoose.models.User || mongoose.model("User", userModelSchema);
export default User;