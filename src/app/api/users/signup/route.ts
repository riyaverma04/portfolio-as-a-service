
import {NextResponse, NextRequest} from "next/server"
import {connectToDatabase} from "../../../../dbConfig/dbconfig"
import bcrypt from "bcryptjs";

import User from "@/models/userModel";

connectToDatabase();

export async function POST(request:NextRequest){
   try{
    
    const reqBody =await  request.json();
    console.log("Request body: ", reqBody)

    const {userName, email, password} = reqBody;

    //check user exists or not
    const user = await User.findOne({email});
    if(user){
        return NextResponse.json({message:"User already exists"}, {status:400})
    }
    //if user does not exist then bcrypt the password and save the user in the database
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({
        userName,
        email,
        password: hashedPassword
    })

    const savedUser = await newUser.save();
    console.log("Saved user: ", savedUser)  
    return NextResponse.json({message:"User created successfully"}, {status:201})

    

   }catch(error: any){
    console.log("Error in login route: ", error)
    return NextResponse.json({message:"Internal Server Error"}, {status:500})

   }
   
   
   
    
   


}