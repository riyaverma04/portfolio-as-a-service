import mongoose from "mongoose";

export async function connectToDatabase(){
    try{
        //cponnect to the daatabase
        console.log(process.env.MONGODB_URI!)
        await mongoose.connect(process.env.MONGODB_URI!);
        const connection = mongoose.connection;
        connection.on("connected", () => {
            console.log("Connected to the database successfully");
        }
        );
        connection.on("error", (err) => {
            console.log("Error connecting to the database: ", err);
        });

    }catch(error){
        console.log(
            "Error connecting to the database: ",
        )
        console.log(error)
    }
}
