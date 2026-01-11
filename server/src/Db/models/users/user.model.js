const mongoose=require('mongoose');

const Address=mongoose.Schema({
    street:{
        type:String,
        required:true
    },
    city:{
        type:String,
        required:true
    },
    state:{
        type:String,
        required:true
    },
    country:{
        type:String,
        required:true
    },
    zipCode:{
        type:String,
        required:true
    }
},{_id:false})  




const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true,
    unique: true, // important to avoid duplicate emails
  },

  password: {
    type: String,
    required: false, // because google user may not have a password
  },

  googleId: {
    type: String,
    required: false, // only present if logged via Google
    index: true,      // faster lookup for OAuth flows
  },

  role: {
    type: String,
    enum: ['admin', 'user'],
    default: 'user'
  },
  refreshToken:{
    type: String,
  },
  image:{
    type:String
  }

}, { timestamps: true })


module.exports=userSchema