import mongoose from "mongoose";
const UserSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true
    },
    password:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        trim:true,
        unique:true,
        lowercase:true
    },
    role:{
        type:String,
        enum:["attendee","organizer"],
        default:"attendee"
    }
},{timestamps:true});
const User = mongoose.model("User",UserSchema);
export default User;