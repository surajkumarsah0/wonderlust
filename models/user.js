const mongoose=require("mongoose")
const passportLocalMongoose=require("passport-local-mongoose")
// by default the passport-local-mongoose create a username and password field
const userSchema =new mongoose.Schema({
    email:{
        type:String,
        required:true,
    }
})

userSchema.plugin(passportLocalMongoose);
module.exports = mongoose.model('User', userSchema);