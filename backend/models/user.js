// const mongoose=require('mongoose')

// const schema=new mongoose.Schema({
//     id:Number,
//     name:String,
//     age:Number

// })

// const model=mongoose.model('pet',schema)
// module.exports=model

const mongoose = require('mongoose');

const schema = new mongoose.Schema({
  name: String,
  email:String,
  password:String,
  isActivated:{
    type:Boolean,
    default:false
  }
 }
// ,{
//     collection:'pets'
// }
);

const model = mongoose.model('User', schema); // Better name than 'pet'
module.exports = model;