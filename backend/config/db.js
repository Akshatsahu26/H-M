import mongoose from "mongoose";

export const connectDB = async () =>{
    try {
        let res = await mongoose.connect("mongodb+srv://Akshat_dbuser:Qxrtru9OTcjI1U1b@hm.eudi47f.mongodb.net/");
        if(res){
            console.log("mongodb is connected");
        }
    } catch (error) {
        console.error("error in connecting mongodb:", error);
    }
}; 


