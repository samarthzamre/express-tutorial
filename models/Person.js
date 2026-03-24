import mongoose, { Mongoose } from "mongoose";

const personSchema = new Mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    age:Number,
    email:String
})

export const Person = mongoose.model('Person',personSchema);