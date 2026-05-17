import mongoose from "mongoose";

const mentorSchema = new mongoose.Schema({
    name:{type:String, required:true},
    email:{type:String, required:true, unique:true},
    password:{type:String, required:true},
    image:{type:String, required:true},
    speciality:{type:String, required:true},
    company:{type:String, required:true},
    experience:{type:String, required:true},
    about:{type:String, required:true},
    available:{type:Boolean, default:true},
    hourly_rate:{type:Number, required:true},
    address:{type:Object, required:true},
    date:{type:Number, required:true},
    slots_booked:{type:Object, default:{}}

},{minimize:false})

const mentorModel = mongoose.models.mentor || mongoose.model('mentor',mentorSchema)

export default mentorModel