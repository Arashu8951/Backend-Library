const mongoose=require('mongoose');
const BookSchema=new mongoose.Schema({
title:{
    type:String,
    required:[true,'book title is reqired'],
    trim:true,
    maxLength:[100,'almost 100 characters']
},
author:{
     type:String,
    required:[true,'author name is reqired'],
    trim:true
},
  category: {
        type: String,
        required: [true, 'Category is required'],
        trim: true
    },
    ISBN: {
        type: String,
        required: [true, 'ISBN is required'],
        trim: true
    },
    availableCopies: {
        type: Number,
        required: [true, 'Available copies are required'],
        min: [0, 'Available copies cannot be negative'],
        default: 0
    }
},{timestamps:true})

module.exports = mongoose.model('Book',BookSchema)


