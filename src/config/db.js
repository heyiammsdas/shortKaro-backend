import mongoose from "mongoose" ;
import dotenv from "dotenv" ;


const connectDB = async()=> {

    try{
        await mongoose.connect(process.env.MONGO_URI) ;
        console.log("Connected to the database") ;
    }
    catch(error){
        console.error("Error occured" , error.message) ;
    }
 

}

export default connectDB ;