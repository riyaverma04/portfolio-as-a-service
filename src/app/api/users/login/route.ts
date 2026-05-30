import useRouter from "next/navigation"
import {NextResponse, NextRequest} from "next/server"
import {connectToDatabase} from "../../../../dbConfig/dbconfig"
import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken';

import User from "@/models/userModel";

connectToDatabase();

export  async function POST(request:NextRequest){
   try{
    
    const reqBody =await  request.json();
    console.log("Request body: ", reqBody)

    const { email, password} = reqBody;

    //check user exists or not
    const user = await User.findOne({email});
    if(!user){
        return NextResponse.json({message:"User does not exist"}, {status:400})
    }
    //if user exists then compare the password
    const isPasswordMatched = await bcrypt.compare(password, user.password);
    if(!isPasswordMatched){
        return NextResponse.json({message:"Invalid credentials"}, {status:400})
    }
    //if password is matched then return success message
    const response = NextResponse.json({message:"Login successful"}, {status:200})        
    //generate a token and set it in the cookie
    const tokenData = jwt.sign({
        _id: user._id,
        email:user.email,
        userName: user.userName

    },process.env.JWT_SECRET!, {expiresIn:"1d"})
    response.cookies.set("token", tokenData, {
        httpOnly: true
    })
    return response;

   }catch(error: any){
    console.log("Error in login route: ", error)
    return NextResponse.json({message:"Internal Server Error"}, {status:500})

   }
   
   
   
    
   


}